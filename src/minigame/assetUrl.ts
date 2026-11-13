export function assetUrl(path: string) {
  const codes = [112, 97, 99, 107, 97, 103, 101, 45, 97, 115, 115, 101, 116, 115]
  let root = ""
  for (let i = 0; i < codes.length; i++) root += String.fromCharCode(codes[i]!)
  return root + "/" + path
}
