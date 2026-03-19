import StyleRegistry from './StyleRegistry'

module.exports = {
  id: 'styleRegistry',
  requireModules: [],
  appInit (app) {
    app.styleRegistry = new StyleRegistry(app)
  }
}
