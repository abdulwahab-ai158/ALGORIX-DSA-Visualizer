<?php require 'includes/app.php';
if($_SERVER['REQUEST_METHOD']==='POST'){ check_csrf($_POST['csrf']??'');
 if(uid()) db()->prepare('DELETE FROM execution_history WHERE user_id=?')->execute([uid()]); else unset($_SESSION['history']);
 header('Location: dashboard.php'); exit; }
$f=$_GET['f']??''; $all=$_SESSION['history']??[];
if(uid()){ $q=db()->prepare('SELECT * FROM execution_history WHERE user_id=? ORDER BY id DESC'); $q->execute([uid()]); $all=$q->fetchAll(PDO::FETCH_ASSOC); }
$rows=array_slice(array_filter($all,fn($r)=>!$f||$r['module']===$f),0,15);
$count=array_count_values(array_column($all,'module')); $max=max([1,...array_values($count)]);
$done=count($count); $pct=round($done/count(MODULES)*100); $last=$all[0]['module']??null;
top('Dashboard'); ?>
<header class="panel welcome"><div><small>DASHBOARD</small><h1 class="chrome">Welcome, <?=h($_SESSION['name']??'Guest')?></h1>
<p><?=uid()?'Your progress is saved to your account.':'Guest history lasts for this session only.'?></p>
<a class="btn" href="module.php?m=<?=h($last??'arrays')?>"><?=$last?'Continue '.h(MODULES[$last][0]):'Start learning'?></a></div>
<div class="donut" style="--p:<?=$pct?>"><b><?=$pct?>%</b></div></header>
<div class="tiles"><div class="tile"><small>Activities</small><b><?=count($all)?></b></div><div class="tile"><small>Modules explored</small><b><?=$done?> / <?=count(MODULES)?></b></div><div class="tile"><small>Last used</small><b><?=$last?h(MODULES[$last][0]):'None yet'?></b></div></div>
<section class="panel"><h2>Activity by module</h2><div class="chart"><?php foreach(MODULES as $k=>$m){$c=$count[$k]??0; echo "<a href='module.php?m=$k' title='$m[0]: $c'><b>$c</b><i style='height:".(6+$c/$max*130)."px'></i><small>$m[0]</small></a>";} ?></div></section>
<h2>Modules</h2><div class="grid"><?php foreach(MODULES as $k=>$m) echo "<a class='card' href='module.php?m=$k'><span class='badge'>".h(strtoupper(substr($m[0],0,2)))."</span><h3>$m[0]</h3><p>$m[1]</p></a>"; ?></div>
<section class="panel"><h2>Recent activity</h2><div class="row chips"><a href="dashboard.php">All</a><?php foreach($count as $k=>$c) echo "<a href='?f=".h($k)."'>".h(MODULES[$k][0])."</a>"; ?></div>
<table><tr><th>Module</th><th>Operation</th><th>Input</th><th>Date</th></tr>
<?php foreach($rows as $r) echo '<tr><td><a href="module.php?m='.h($r['module']).'">'.h(MODULES[$r['module']][0]).'</a></td><td>'.h($r['operation']).'</td><td>'.h($r['input']).'</td><td>'.h($r['created_at']).'</td></tr>';
if(!$rows) echo '<tr><td colspan="4">No activity yet. Open a module to begin.</td></tr>'; ?></table>
<form method="post"><input type="hidden" name="csrf" value="<?=$_SESSION['csrf']?>"><button class="btn alt">Clear history</button></form></section>
<?php bottom();
