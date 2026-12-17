-----------------------------------------------------------------------------------------------------------
# Site Used -  Amazon

Scenario 1 : Search for any product say Makeup Products and click on any product and add to cart. Validate it's ratings.

Scenario 2 : Search for any products , In the list apply the sorting in Price say low to high and validate it.

Scenario 3 : Create a Wishlist  , search products and add to Wishlist  Open wishlist and Validate them.

Scenario 4 : Click on Language Dropdown on Home and Try to Select any other language . Validate if correct page is opened successfully.

Scenario 5 : Click on alexa for shopping , Ask any query and validate it's Response.
 
Scenaio:6 : Click on Returns and list and validate the Returns if any.
 

POM Model:

# tests
productSearching.Spec.js
productsSort.spec.js
wishlistWorking.spec.js
languageChange.spec.js
alexaSearching.spec.js
returnCheck.spec.js

#pageObjects
login.js
searchProducts.js
sortProducts.js
wishlist.js
language.js
returns.js

#testData
login.js

#fixtures(to be skipped as of now)
#utlis(to be Skipped as of now)