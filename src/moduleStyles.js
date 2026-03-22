let moduleStyles = null

module.exports = function moduleStyles (app) {
  app.on('list-styles', promises => listModuleStyles(app, promises))
  app.on('get-style', (id, promises) => getModuleStyle(app, id, promises))
}

function listModuleStyles (app, promises) {
  if (moduleStyles) {
    promises.push(new Promise((resolve) => resolve(moduleStyles)))
  }

  moduleStyles = []
  promises.push(new Promise((resolve) => {
    this.moduleStyles = []
    ;(app.modules || []).forEach(module => {
      if (module.styles) {
        moduleStyles = moduleStyles.concat(module.styles)
      }
    })

    resolve(moduleStyles)
  }))
}

function getModuleStyle (app, id, promises) {
  promises.push(new Promise((resolve, reject) => {
    const found = moduleStyles.filter(style => style.id === id)

    if (!found.length) {
      reject(new Error("module style " + id + " not found"))
    }

    resolve(found[0])
  }))
}
