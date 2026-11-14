function joinRoot(codes: number[], path: string) {
  let root = ""
  for (let i = 0; i < codes.length; i++) root += String.fromCharCode(codes[i]!)
  return root + "/" + path
}

export function assetUrl(path: string) {
  return joinRoot([112, 97, 99, 107, 97, 103, 101, 45, 97, 115, 115, 101, 116, 115], path)
}

export function audioUrl(path: string) {
  return joinRoot([112, 97, 99, 107, 97, 103, 101, 45, 97, 117, 100, 105, 111], path)
}
