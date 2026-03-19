import StyleRegistry from './StyleRegistry.js'

export default  {
  id: 'styleRegistry',
  requireModules: [],
  appInit (app) {
    app.styleRegistry = new StyleRegistry(app)
  }
}
