<?php
session_start();
require __DIR__.'/../config/database.php';
$_SESSION['csrf'] ??= bin2hex(random_bytes(16));
const MODULES=['arrays'=>['Arrays / Lists','Create, insert, delete, update, search'],'searching'=>['Linear Search','Check elements one by one'],'sorting'=>['Sorting','Bubble, Selection, Insertion, Merge'],'linked'=>['Linked Lists','Singly, doubly, circular'],'stack'=>['Stack','Last in, first out'],'queue'=>['Queue','First in, first out; circular and priority'],'trees'=>['Trees','Terms and node calculations'],'traversals'=>['Tree Traversals','Preorder, inorder, postorder'],'bst'=>['Binary Search Tree','Insert and search'],'avl'=>['AVL Tree','Balance factor and rotations'],'graphs'=>['Graphs','Directed, weighted, representation'],'graphalgo'=>['Graph Algorithms','Kruskal and Dijkstra (MST, shortest path)'],'recursion'=>['Recursion','Base case, calls and returns']];
function ctable($k){$n=fn($a,$t,$s='O(1)')=>[$a,$t,$t,$t,$s];
$c=['arrays'=>[$n('Access / Update','O(1)'),$n('Append (amortized)','O(1)'),['Insert / Delete','O(1)','O(n)','O(n)','O(1)'],['Search','O(1)','O(n)','O(n)','O(1)'],$n('Create / Display','O(n)')],
'searching'=>[['Linear Search','O(1)','O(n)','O(n)','O(1)']],
'sorting'=>[['Bubble (early stop)','O(n)','O(n²)','O(n²)','O(1)'],$n('Selection','O(n²)'),['Insertion','O(n)','O(n²)','O(n²)','O(1)'],$n('Merge','O(n log n)','O(n)')],
'linked'=>[['Insert / Delete by position or value','O(1)','O(n)','O(n)','O(1)'],['Search','O(1)','O(n)','O(n)','O(1)'],$n('Create / Display','O(n)')],
'stack'=>[$n('Push / Pop / Peek','O(1)'),$n('Display','O(n)')],
'queue'=>[$n('Linear, circular, linked: enqueue / dequeue','O(1)'),['Priority (sorted list): enqueue','O(1)','O(n)','O(n)','O(1)'],$n('Priority: dequeue (linked list)','O(1)')],
'trees'=>[$n('Build / measure height','O(n)','O(n)')],'traversals'=>[$n('Any traversal','O(n)','O(h)')],
'bst'=>[['Insert / Search','O(1)','O(log n)','O(n)','O(1)']],'avl'=>[['Insert','O(log n)','O(log n)','O(log n)','O(log n)']],
'graphs'=>[$n('Build adjacency list','O(V + E)','O(V + E)')],'graphalgo'=>[$n('Kruskal','O(E log E)','O(V + E)'),$n('Dijkstra (array version used here)','O(V² + E)','O(V + E)')],
'recursion'=>[$n('Factorial','O(n)','O(n)')]];
echo '<table><tr><th>Operation</th><th>Best</th><th>Average</th><th>Worst</th><th>Space</th></tr>';foreach($c[$k] as $r) echo '<tr><td>'.implode('</td><td>',$r).'</td></tr>';echo '</table>';}
function h($s){return htmlspecialchars((string)$s,ENT_QUOTES);}
function uid(){return $_SESSION['uid']??null;}
function check_csrf($t){if(!hash_equals($_SESSION['csrf'],(string)$t)){http_response_code(403);exit('Session expired. Refresh the page.');}}
function top($title){ ?>
<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1">
<title><?=h($title)?> | ALGORIX</title><link rel="stylesheet" href="assets/css/style.css?v=5"></head><body>
<nav><a class="brand" href="index.php"><svg class="ring" viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="38" fill="none" stroke="#c7cbd1" stroke-width="7" stroke-dasharray="60 20"/><circle cx="50" cy="12" r="11" fill="#e0262f"/><circle cx="83" cy="69" r="9" fill="#fff"/><circle cx="17" cy="69" r="9" fill="#888"/><path d="M50 12L83 69H17Z" fill="none" stroke="#e0262f" stroke-width="3"/></svg><b class="chrome">ALGORIX</b></a>
<span><a href="dashboard.php">Dashboard</a><a href="complexity.php">Complexity</a><a href="about.php">About</a><?php if(uid()){?><a href="logout.php">Logout</a><?php }else{?><a href="login.php">Login</a><?php }?>
<img class="uni" src="assets/images/university-logo.png" alt="University of Layyah"></span></nav><main>
<?php }
function bottom(){echo '</main><footer>ALGORIX · University of Layyah · Data Structures project</footer></body></html>';}
