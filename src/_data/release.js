import site from './site.js'

export default function () {
  return {
    appStoreUrl: site.app.appStoreUrl,
    requirements: site.app.requirements,
  }
}
