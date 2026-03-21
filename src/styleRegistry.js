import StyleRegistry from './StyleRegistry.js'

export default  {
  id: 'styleRegistry',
  requireModules: ['config'],
  appInit (app) {
    app.styleRegistry = new StyleRegistry(app)
  }
}
