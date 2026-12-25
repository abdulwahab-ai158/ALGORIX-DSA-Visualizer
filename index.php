<?php require 'includes/app.php'; top('Home'); ?>
<section class="hero"><div><svg class="ring big" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="38" fill="none" stroke="#c7cbd1" stroke-width="7" stroke-dasharray="60 20"/><circle cx="50" cy="12" r="11" fill="#e0262f"/><circle cx="83" cy="69" r="9" fill="#fff"/><circle cx="17" cy="69" r="9" fill="#888"/><path d="M50 12L83 69H17Z" fill="none" stroke="#e0262f" stroke-width="3"/></svg><h1 class="chrome">Watch algorithms think.</h1>
<p>See data structures work, step by step.</p>
<a class="btn" href="dashboard.php">Continue as guest</a> <a class="btn alt" href="login.php?new=1">Create account</a></div>
<div class="demo"><?php foreach([40,75,30,95,55,85,20,65] as $i=>$v) echo "<i style='height:$v%;animation-delay:".($i*.18)."s'></i>"; ?></div></section>
<div class="grid"><?php foreach(MODULES as $k=>$m) echo "<a class='card' href='module.php?m=$k'><h3>$m[0]</h3><p>$m[1]</p></a>"; ?></div>
<?php bottom();
