<?php require 'includes/app.php'; top('Complexity'); echo '<h1 class="chrome">Complexity</h1>';
foreach(MODULES as $k=>$m){echo "<section class='panel'><h2>$m[0]</h2>";ctable($k);echo '</section>';} bottom();
