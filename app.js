// wrap everything in IIFE 

(function () {

    // defining the Angular module
    angular.module('NarrowItDownApp', []); 
    // Need to register the service
    angular.module('NarrowItDownApp').service('MenuSearchService', MenuSearchService); 

    MenuSearchService.$inject = ['$http']; 

    function MenuSearchService($http) {
        var service = this; 

        // need to grap all the menu items from the API based on search terms from user
        service.getMatchedMenuItems = function(searchTerm) {
            return $http({
                method: 'GET', 
                url: 'https://coursera-jhu-default-rtdb.firebaseio.com/menu_items.json'
            }).then(function(result) {
                var foundItems = []; 
                var categories = result.data; 
                // go through each category 
                for (var categoryType in categories) {
                    if (categories.hasOwnProperty(categoryType)){
                        var items = categories[categoryType].menu_items; 
                        for(var i=0; i < items.length; i++) {
                            var item = items[i]; 
                            // grap every term that appears in the description of the menu items
                            if ( searchTerm && item.description && item.description.toLowerCase().indexOf(searchTerm.toLowerCase()) !== -1)
                            {
                                foundItems.push(item);
                            }
                        }
                    }
                }
            
            // returns the final list of matches
            return foundItems;
        }); 
    }
}


     


angular.module('NarrowItDownApp').controller('NarrowItDownController', NarrowItDownController); 

NarrowItDownController.$inject = ['MenuSearchService']; 
function NarrowItDownController(MenuSearchService) 
{
    var self = this; 
    self.searchTerm = ''; 
    self.found = []; 
    self.narrowItDown = function (){
        if (!self.searchTerm || self.searchTerm.trim() === '')
        {
            self.found = []; 
            return;
        }

        MenuSearchService.getMatchedMenuItems(self.searchTerm).then(function(items)
    {
        self.found = items; 
    }); 
    }; 

    self.removeItem = function (index) {
        self.found.splice(index,1); 
    }; 
}

    angular.module('NarrowItDownApp').directive('foundItems', foundItemsDirective); 

    function foundItemsDirective() 
    {
        return {
            templateUrl: 'found-items.html', 
            scope : {
                found: '<items', 
                onRemove: '&onRemove'
            }
        }; 
    }
})(); 
     
        
