import AppKit
import Foundation

let publicDir = URL(fileURLWithPath: "public", isDirectory: true)

func renderSVG(_ svgURL: URL, size: Int) -> URL {
  let outDir = FileManager.default.temporaryDirectory
    .appendingPathComponent("dg-fav-\(UUID().uuidString)", isDirectory: true)
  try! FileManager.default.createDirectory(at: outDir, withIntermediateDirectories: true)
  let proc = Process()
  proc.executableURL = URL(fileURLWithPath: "/usr/bin/qlmanage")
  proc.arguments = ["-t", "-s", "\(size)", "-o", outDir.path, svgURL.path]
  try! proc.run()
  proc.waitUntilExit()
  return try! FileManager.default.contentsOfDirectory(at: outDir, includingPropertiesForKeys: nil)
    .first { $0.pathExtension.lowercased() == "png" }!
}

func transparentFromWhiteMatte(pngURL: URL, rgb: (UInt8, UInt8, UInt8), outSize: Int) -> Data {
  let srcImg = NSImage(contentsOf: pngURL)!
  let srcRep = NSBitmapImageRep(data: srcImg.tiffRepresentation!)!

  // Draw source into a known sRGB RGBA bitmap
  let w = outSize
  let h = outSize
  let outRep = NSBitmapImageRep(
    bitmapDataPlanes: nil,
    pixelsWide: w,
    pixelsHigh: h,
    bitsPerSample: 8,
    samplesPerPixel: 4,
    hasAlpha: true,
    isPlanar: false,
    colorSpaceName: .deviceRGB,
    bytesPerRow: w * 4,
    bitsPerPixel: 32
  )!

  NSGraphicsContext.saveGraphicsState()
  let ctx = NSGraphicsContext(bitmapImageRep: outRep)!
  NSGraphicsContext.current = ctx
  ctx.imageInterpolation = .high
  // fill white first so matte math is stable
  NSColor.white.setFill()
  NSBezierPath.fill(NSRect(x: 0, y: 0, width: w, height: h))
  srcRep.draw(in: NSRect(x: 0, y: 0, width: w, height: h))
  NSGraphicsContext.restoreGraphicsState()

  guard let pixels = outRep.bitmapData else { fatalError("no bitmapData") }
  let bpr = outRep.bytesPerRow
  for y in 0..<h {
    for x in 0..<w {
      let i = y * bpr + x * 4
      let r = pixels[i]
      let g = pixels[i + 1]
      let b = pixels[i + 2]
      // coverage from darkness against white matte
      let cover = 1.0 - (Double(r) + Double(g) + Double(b)) / (3.0 * 255.0)
      let a = UInt8(max(0.0, min(255.0, cover * 255.0)).rounded())
      pixels[i] = rgb.0
      pixels[i + 1] = rgb.1
      pixels[i + 2] = rgb.2
      pixels[i + 3] = a
    }
  }

  return outRep.representation(using: .png, properties: [:])!
}

func writePNGBasedICO(pngData: Data, to url: URL) {
  var ico = Data()
  ico.append(contentsOf: [0x00, 0x00, 0x01, 0x00, 0x01, 0x00])
  // 0x00 width/height means 256; for 32 use 0x20
  ico.append(contentsOf: [0x20, 0x20, 0x00, 0x00, 0x01, 0x00, 0x20, 0x00])
  var size = UInt32(pngData.count).littleEndian
  var offset: UInt32 = 22
  withUnsafeBytes(of: &size) { ico.append(contentsOf: $0) }
  withUnsafeBytes(of: &offset) { ico.append(contentsOf: $0) }
  ico.append(pngData)
  try! ico.write(to: url)
}

let lightSVG = publicDir.appendingPathComponent("favicon-light.svg")
let rendered = renderSVG(lightSVG, size: 256)
let pngData = transparentFromWhiteMatte(
  pngURL: rendered,
  rgb: (0x1A, 0x15, 0x0A),
  outSize: 32
)
try! pngData.write(to: publicDir.appendingPathComponent("favicon.png"))
writePNGBasedICO(pngData: pngData, to: publicDir.appendingPathComponent("favicon.ico"))

// verify
let check = NSBitmapImageRep(data: pngData)!
func dump(_ x: Int, _ y: Int) {
  let c = check.colorAt(x: x, y: y)!
  print(
    String(
      format: "%d,%d R%.2f G%.2f B%.2f A%.2f",
      x, y, c.redComponent, c.greenComponent, c.blueComponent, c.alphaComponent
    )
  )
}
dump(0, 0)
dump(16, 16)
print("bytes", pngData.count)
