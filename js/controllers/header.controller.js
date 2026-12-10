;(function(window, angular) {

  'use strict';

  angular.module('app')
  .controller('headerController', [
    '$scope',
    function($scope) {
      console.log('Header controller...');

      // Set local methods
      $scope.methods = {

        // Close navbar
        closeNavbar: () => {
          const navbar = document.getElementById('navbarContent');
          if (navbar && navbar.classList.contains('show')) {
            const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navbar, { toggle: false });
            bsCollapse.hide();
          }
        }
      };
    }
  ]);
  
})(window, angular);