import fs from 'node:fs'
const rules=JSON.parse(fs.readFileSync(new URL('../config/packages.json',import.meta.url)))
const overrides=new Map(Object.entries(rules).map(([repo,patterns])=>[repo.toLowerCase(),patterns.map(p=>new RegExp(p,'i'))]))
const metadata=/(?:^|[-_. ])(?:source(?:s|code)?|src|debug|symbols?|pdb|checksums?|sha\d+(?:sums?)?|license|manifest|docs?|readme|release[-_. ]?notes|signatures?)(?:[-_. ]|$)/i
const installer=/\.(exe|msi|msix|msixbundle|appimage|dmg|pkg|deb|rpm|apk)$/i
const archive=/(?:^|[-_. ])(?:portable|setup|installer|binary|binaries|win(?:dows)?(?:32|64)?|linux|macos|darwin|x64|arm64)(?:[-_. ]|$).*\b(?:zip|7z|tar\.gz|tar\.xz)$/i
export function isPackage(repo,name){
 if(!name||metadata.test(name))return false
 const custom=overrides.get(repo.toLowerCase())
 return custom?custom.some(re=>re.test(name)):installer.test(name)||archive.test(name)
}
