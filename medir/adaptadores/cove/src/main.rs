// SPDX-License-Identifier: MIT
//! Adaptador de Cove para el protocolo de comun.h.
mod protocolo {
    use std::fmt::{Display, Write as _};
    use std::fs::File;
    use std::io::{self, BufWriter, Write};
    use std::process::ExitCode;
    use std::time::Instant;

    pub struct Drawing<P> {
        pub points: (f32, f32),
        pub pixels: P,
    }

    pub trait Pixels {
        fn size(&self) -> (u32, u32);
        fn write_rgb(&self, out: &mut dyn Write) -> io::Result<()>;
    }

    pub trait Reader: Sized {
        type Pixels: Pixels;
        type Error: Display;
        fn open(path: &str) -> Result<Self, Self::Error>;
        fn pages(&self) -> Result<i32, Self::Error>;
        fn draw(&self, index: i32, side: f32) -> Result<Drawing<Self::Pixels>, Self::Error>;
    }

    pub fn run<R: Reader>(name: &str, version: &str) -> ExitCode {
        let args: Vec<String> = std::env::args().collect();
        let [_, path, side, prefix, pages @ ..] = args.as_slice() else {
            return usage(&args);
        };
        let Ok(side @ 1..=65_535) = side.parse::<u32>() else {
            return usage(&args);
        };
        if pages.is_empty() {
            return usage(&args);
        }
        say(&format!(
            r#"{{"paso":"motor","nombre":{},"version":{}}}"#,
            json(name),
            json(version)
        ));

        let start = Instant::now();
        let opened = R::open(path).and_then(|reader| Ok((reader.pages()?, reader)));
        let seconds = start.elapsed().as_secs_f64();
        let (count, reader) = match opened {
            Ok(opened) => opened,
            Err(error) => {
                say(&failure("abrir", None, &error));
                return ExitCode::FAILURE;
            }
        };
        say(&format!(
            r#"{{"paso":"abrir","s":{seconds:.6},"paginas":{count}}}"#
        ));

        let mut failed = false;
        for page in pages {
            let number = page.parse::<i32>().unwrap_or(0);
            if number < 1 || number > count {
                say(&failure("pagina", Some(number), &"la página no existe"));
                failed = true;
                continue;
            }
            let start = Instant::now();
            let drawn = reader.draw(number - 1, side as f32);
            let seconds = start.elapsed().as_secs_f64();
            match drawn {
                Ok(Drawing { points, pixels }) => {
                    let (width, height) = pixels.size();
                    say(&format!(
                        r#"{{"paso":"pagina","n":{number},"s":{seconds:.6},"pt":[{:.3},{:.3}],"px":[{width},{height}]}}"#,
                        points.0, points.1
                    ));
                    if let Err(error) = write_ppm(&format!("{prefix}_p{number}.ppm"), &pixels) {
                        eprintln!("{prefix}_p{number}.ppm: {error}");
                        failed = true;
                    }
                }
                Err(error) => {
                    say(&failure("pagina", Some(number), &error));
                    failed = true;
                }
            }
        }
        if failed {
            ExitCode::FAILURE
        } else {
            ExitCode::SUCCESS
        }
    }

    fn usage(args: &[String]) -> ExitCode {
        let name = args.first().map_or("cove-arena", String::as_str);
        eprintln!("usage: {name} FILE SIDE_PX PREFIX PAGE [PAGE...]");
        ExitCode::from(2)
    }

    fn say(line: &str) {
        let mut out = io::stdout().lock();
        let _ = writeln!(out, "{line}").and_then(|()| out.flush());
    }

    fn failure(step: &str, page: Option<i32>, error: &dyn Display) -> String {
        let page = page.map_or(String::new(), |number| format!(r#","n":{number}"#));
        format!(
            r#"{{"paso":"{step}"{page},"error":{}}}"#,
            json(&error.to_string())
        )
    }

    fn json(text: &str) -> String {
        let mut out = String::from('"');
        for c in text.chars() {
            match c {
                '"' | '\\' => out.extend(['\\', c]),
                c if c < ' ' => {
                    let _ = write!(out, "\\u{:04x}", c as u32);
                }
                c => out.push(c),
            }
        }
        out.push('"');
        out
    }

    fn write_ppm(path: &str, pixels: &impl Pixels) -> io::Result<()> {
        let mut out = BufWriter::with_capacity(1 << 20, File::create(path)?);
        let (width, height) = pixels.size();
        write!(out, "P6\n{width} {height}\n255\n")?;
        pixels.write_rgb(&mut out)?;
        out.flush()
    }
}

use std::fs::File;
use std::io::{self, Write};
use std::process::ExitCode;

use memmap2::{Advice, Mmap};
use mupdf::pdf::PdfDocument;
use mupdf::{Error, Matrix};
use prev_pdf::banded::{self, Picture};
use protocolo::{Drawing, Pixels, Reader, run};

const READ_AT_ONCE: usize = 64 << 20;

struct Cove(PdfDocument);

struct Rgb(Picture);

impl Pixels for Rgb {
    fn size(&self) -> (u32, u32) {
        (self.0.width as u32, self.0.height as u32)
    }

    fn write_rgb(&self, out: &mut dyn Write) -> io::Result<()> {
        self.0
            .strips
            .iter()
            .try_for_each(|rows| out.write_all(rows))
    }
}

impl Reader for Cove {
    type Pixels = Rgb;
    type Error = Error;

    fn open(path: &str) -> Result<Self, Error> {
        let file = File::open(path)?;
        // SAFETY: el fichero se mantiene sin cambios durante la lectura.
        let bytes: &'static Mmap = Box::leak(Box::new(unsafe { Mmap::map(&file) }?));
        if bytes.len() <= READ_AT_ONCE {
            let _ = bytes.advise(Advice::WillNeed);
        }
        PdfDocument::from_static(bytes).map(Self)
    }

    fn pages(&self) -> Result<i32, Error> {
        self.0.page_count()
    }

    fn draw(&self, index: i32, side: f32) -> Result<Drawing<Rgb>, Error> {
        let page = self.0.load_pdf_page(index)?;
        let invalid = || Error::InvalidArgument("invalid page dimensions".into());
        let bounds = page.bounds()?;
        let (width, height) = (bounds.width(), bounds.height());
        if !(width > 0.0 && height > 0.0 && width.is_finite() && height.is_finite()) {
            return Err(invalid());
        }
        let scale = side / width.max(height);
        if !scale.is_finite() {
            return Err(invalid());
        }
        let pixels = banded::draw_page(&page, &Matrix::new_scale(scale, scale))?;
        Ok(Drawing {
            points: (width, height),
            pixels: Rgb(pixels),
        })
    }
}

fn main() -> ExitCode {
    banded::warm_up();
    run::<Cove>("Cove", env!("CARGO_PKG_VERSION"))
}
