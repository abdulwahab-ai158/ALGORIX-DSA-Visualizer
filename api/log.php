<?php require '../includes/app.php';
check_csrf($_SERVER['HTTP_X_CSRF']??'');
$d=json_decode(file_get_contents('php://input'),true);
if(!isset(MODULES[$d['module']??''])){http_response_code(400);exit;}
$r=['module'=>$d['module'],'operation'=>substr((string)($d['operation']??''),0,40),'input'=>substr((string)($d['input']??''),0,255),'created_at'=>date('Y-m-d H:i')];
if(uid()) db()->prepare('INSERT INTO execution_history(user_id,module,operation,input) VALUES(?,?,?,?)')->execute([uid(),$r['module'],$r['operation'],$r['input']]);
else { $g=$_SESSION['history']??[]; array_unshift($g,$r); $_SESSION['history']=array_slice($g,0,50); }
