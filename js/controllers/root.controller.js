;(function(window, angular) {

  'use strict';

  angular.module('app')
  .controller('rootController', [
    '$scope',
    function($scope) {
      console.log('Root controller...');
    }
  ]);
  
})(window, angular);