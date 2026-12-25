<?php require 'includes/app.php';
$m=$_GET['m']??''; if(!isset(MODULES[$m])) $m='stack';
// inputs: id=>default ; select options ; buttons
$ui=['arrays'=>[['a'=>'10,20,30','v'=>'25','x'=>'1'],[],'Create,Insert,Append,Delete,Update,Search,Display'],
'searching'=>[['a'=>'64,25,12,22,11','v'=>'22'],[],'Linear Search'],'sorting'=>[['a'=>'64,25,12,22,11'],[],'Bubble Sort,Selection Sort,Insertion Sort,Merge Sort'],
'linked'=>[['a'=>'10,20,30','v'=>'25','x'=>'1'],['Singly','Doubly','Circular'],'Create,Insert,Delete,Search,Display'],
'stack'=>[['v'=>'5'],[],'Push,Pop,Peek,Display,Clear'],'queue'=>[['v'=>'5','x'=>'1'],['Linear','Circular','Linked List','Priority'],'Enqueue,Dequeue,Display,Clear'],
'trees'=>[['a'=>'1,2,3,4,5'],[],'Build'],'traversals'=>[['a'=>'1,2,3,4,5,6,7'],[],'Preorder,Inorder,Postorder'],
'bst'=>[['a'=>'50,30,70,20,40','v'=>'60'],[],'Create,Insert,Search,Clear'],'avl'=>[['a'=>'30,20,10'],[],'Insert,Clear'],
'graphs'=>[['a'=>'A-B:4,A-C:2,B-C:1,B-D:5,C-D:8'],['Undirected Weighted','Undirected Unweighted','Directed Weighted','Directed Unweighted'],'Show'],
'graphalgo'=>[['a'=>'A-B:4,A-C:2,B-C:1,B-D:5,C-D:8','v'=>'A'],['Undirected','Directed'],'Kruskal,Dijkstra'],'recursion'=>[['v'=>'5'],[],'Factorial']];
$label=['a'=>$m[0]==='g'?'Edges (A-B:4)':'Values (comma separated)','v'=>$m==='graphalgo'?'Start node':($m==='recursion'?'n':'Value'),'x'=>$m==='queue'?'Priority (1 is highest)':'Position (from 0)'];
top(MODULES[$m][0]); ?>
<h1 class="chrome"><?=MODULES[$m][0]?></h1><p><?=MODULES[$m][1]?></p>
<section class="panel" id="app" data-m="<?=$m?>" data-csrf="<?=$_SESSION['csrf']?>">
<div class="row"><label>Explanation <select id="lang"><option value="0">English</option><option value="1">Hinglish</option></select></label>
<?php if($ui[$m][1]){echo '<select id="type">';foreach($ui[$m][1] as $o) echo "<option>$o</option>";echo '</select>';}
foreach($ui[$m][0] as $id=>$d) echo "<label>$label[$id] <input id='$id' value='$d'></label>"; ?></div>
<div class="row"><?php foreach(explode(',',$ui[$m][2]) as $b) echo "<button data-op='$b'>$b</button>"; ?></div>
<div id="stage"></div><p id="note" aria-live="polite"></p><p id="stats"></p><div id="cx"></div>
<div class="row"><button id="play">Play</button><button id="pause">Pause</button><button id="prev">Previous</button><button id="next">Next</button><button id="reset">Reset</button></div></section>
<section class="panel"><h2>Complexity</h2><?php ctable($m); ?></section>
<script src="assets/js/app.js?v=5"></script><script src="assets/js/guide.js?v=5"></script>
<?php bottom();
