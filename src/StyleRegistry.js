import EntityList from '@geowiki-net/geowiki-lib-app/src/EntityList.js'
import moduleStyles from './moduleStyles.js'

const defaultList = {}

/**
 * @typedef StyleRegistry#file
 * @property {string} id ID of the file.
 * @property {string} [title] title of the file.
 * @property {string} [url] URL of the file (if any).
 * @property {Promise.<string>} [loader] promise, which will resolve to an URL.
 * @property {string} [data] The source code of the Stylesheet.
 */

/**
 * Request list of styles.
 * @event App#list-styles
 * @param {Promise.<StyleRegistry#file[]>} promises push a promise into this array which will resolve into a list of available styles.
 */

/**
 * Request a style by id.
 * @event App#get-style
 * @param {string} id - id of the style we are looking for
 * @param {Promise.<DataSources#file>} promises if the module might return a valid style for the specified id, then push a promise to this array. Only the first promise to resolve will be used.
 */

/**
 * a class which keeps track of all available leaflet-geowiki style sheets.
 * @extends EntityList
 */
class StyleRegistry extends EntityList {
  constructor (app) {
    super(app, app.config.styles, defaultList)
    this.on('update', () => app.emit('styles-update'))
    this.on('list-entities', promises => app.emit('list-styles', promises))
    this.on('get-entitiy', (id, promises) => app.emit('get-style', id, promises))
    moduleStyles(app)

    app.on('refresh', () => {
      this.list(true)
    })
  }

  /**
   * resolves an item to its leaflet-geowiki stylesheet.
   * @param {StyleRegistry#file} item A file descriptor
   * @param {string} url
   * @returns {Promise}
   * @private
   */
  resolveItem (item, url) {
    return new Promise((resolve, reject) => {
      const promises = []

      if (url) {
        return fetch(url)
          .then(req => req.text())
          .then(body => {
            item.data = body
            resolve()
          })
      }

      this.app.emit('style-get', item.id, promises)
      Promise.any(promises)
        .then(body => {
          item.data = body
          resolve()
        })
        .catch(err => {
          reject(err)
        })
    })
  }
}

export default StyleRegistry
