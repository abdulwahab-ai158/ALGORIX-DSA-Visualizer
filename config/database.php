<?php // XAMPP default: user root, password khali
function db(){ static $p; return $p ?: $p=new PDO('mysql:host=localhost;dbname=algorix_db;charset=utf8mb4','root','',
 [PDO::ATTR_ERRMODE=>PDO::ERRMODE_EXCEPTION]); }
