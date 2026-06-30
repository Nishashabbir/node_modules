
private scope of modules 

encapsulation in modules

where we hide the data but can acces them through the export functions 

////////////////////

modules execute only once 

here same module is loaded once and after that the module is cached , now every other import for that module uses that cached version , it doesn't need to load the module again 

import "./counter.js";
import "./counter.js";   doesn't work 
import "./counter.js"; doesn't work 