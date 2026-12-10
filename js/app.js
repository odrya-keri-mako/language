;(function(window, angular) {

  'use strict';

  // Lazy load files
  const lazyLoad = (files) => {
    if (!Array.isArray(files)) files = [files];
    const paths = files.map(file => file.includes('/') ? 
                            file : `./js/controllers/${file}`);
    return ['$ocLazyLoad', ($ocLazyLoad) => $ocLazyLoad.load(paths)];
  };

  // Application module
  angular.module('app', [
    'ui.router',
    'ui.router.state.events',
    'angularCSS',
    'app.services',
    'app.directives',
    'app.constants',
    'oc.lazyLoad'
  ])

  // Application config
  .config([
    '$stateProvider', 
    '$urlRouterProvider', 
    function($stateProvider, $urlRouterProvider) {

      $stateProvider
      .state('root', {
        abstract: true,
        resolve: { 
          loadRootDeps: lazyLoad([
            'root.controller.js',
            './css/root.css',
            'header.controller.js',
            './css/header.css',
            'footer.controller.js',
            './css/footer.css',
          ])
        },
        views: {
          '': {
            templateUrl: './html/layout/root.html',
            controller: 'rootController'
          },
          'header@root': {
            templateUrl: './html/conponents/header.html',
            controller: 'headerController'
          },
          'footer@root': {
            templateUrl: './html/conponents/footer.html',
            controller: 'footerController'
          }
        }
      })

      // Home
			.state('home', {
				url: '/',
        parent: 'root',
				templateUrl: './html/pages/home.html',
				controller: 'homeController',
        resolve: { loadRootDeps: lazyLoad('home.controller.js') },
        css: './css/home.css'
			})
      
      // Contact
			.state('contact', {
				url: '/contact',
        parent: 'root',
				templateUrl: './html/pages/contact.html',
				controller: 'contactController',
        resolve: { loadRootDeps: lazyLoad('contact.controller.js') },
        css: './css/contact.css'
			})
      
      // About
			.state('about', {
				url: '/about',
        parent: 'root',
				templateUrl: './html/pages/about.html',
				controller: 'aboutController',
        resolve: { loadRootDeps: lazyLoad('about.controller.js') },
        css: './css/about.css'
			});
      
      $urlRouterProvider.otherwise('/');
    }
  ])

  // Application run
  .run([
    '$rootScope',
    '$transitions',
    '$timeout',
    'util',
    'lang',
    function($rootScope, $transitions, $timeout, util, lang) {
			console.log('Run...');

      // Initialize language
      lang.init()
      .then(response => { $rootScope.lang = response; })
      .catch(e => console.error(e));

      // Get last theme
      const theme = util.localStorage('get', 'theme');
      $rootScope.theme = theme ?? "dark";

      // Scrool to top 
      $transitions.onSuccess({}, function() {
        $timeout(() => {
          const appContainer = document.querySelector('.app-container');
          if (appContainer && appContainer.scrollTop > 0) {
            appContainer.scrollTo({
              top: 0,
              left: 0,
              behavior: 'smooth'
            });
          }
        }, 100);
      });
    }
  ]);

})(window, angular);