<?php
$conn = mysqli_connect(
    "sqlXXX.epizy.com",  // host
    "epiz_xxxxxx",       // username
    "yourpassword",      // password
    "epiz_xxxxxx_db"     // database
);

if(!$conn){
    die("Connection failed: " . mysqli_connect_error());
}
?>
