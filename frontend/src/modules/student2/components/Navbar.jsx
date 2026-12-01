import React from "react";

import { Link }

from

"react-router-dom";


function Navbar(){


return(


<nav

className="navbar navbar-expand-lg navbar-dark bg-primary"

>


<div className="container-fluid">


<Link

className="navbar-brand"

to="/dashboard"

>

Hospital EMR Portal

</Link>



<div className="navbar-nav ms-auto">



<Link

className="nav-link"

to="/dashboard"

>

Dashboard

</Link>



<Link

className="nav-link"

to="/appointments"

>

Appointments

</Link>



<Link

className="nav-link"

to="/reports"

>

Reports

</Link>



</div>



</div>



</nav>



);


}


export default Navbar;