<?php require 'includes/app.php';
$new=isset($_GET['new']); $err='';
if($_SERVER['REQUEST_METHOD']==='POST'){ check_csrf($_POST['csrf']??'');
 $l=strtolower(trim($_POST['login']??'')); $pw=$_POST['password']??''; $n=trim($_POST['name']??'');
 try{
  $q=db()->prepare('SELECT * FROM users WHERE login=?'); $q->execute([$l]); $u=$q->fetch();
  if($new){
   if(!$n || !(filter_var($l,FILTER_VALIDATE_EMAIL)||preg_match('/^\+?\d{10,15}$/',$l)) || strlen($pw)<6) $err='Enter a name, a valid email or phone, and a password of 6+ characters.';
   elseif($u) $err='This account already exists.';
   else{ db()->prepare('INSERT INTO users(name,login,password) VALUES(?,?,?)')->execute([$n,$l,password_hash($pw,PASSWORD_DEFAULT)]);
     $u=['id'=>db()->lastInsertId(),'name'=>$n]; }
  } elseif(!$u || !password_verify($pw,$u['password'])) $err='Wrong email, phone or password.';
  if(!$err){ session_regenerate_id(true); $_SESSION['uid']=$u['id']; $_SESSION['name']=$u['name']; header('Location: dashboard.php'); exit; }
 }catch(PDOException $e){$err='Database not connected. Start MySQL and import database.sql.';}
}
top($new?'Register':'Login'); ?>
<form class="panel auth" method="post"><h2><?=$new?'Create account':'Welcome back'?></h2><p class="err"><?=h($err)?></p>
<input type="hidden" name="csrf" value="<?=$_SESSION['csrf']?>">
<?php if($new){?><input name="name" placeholder="Full name" maxlength="80" required><?php }?>
<input name="login" placeholder="Email or phone number" maxlength="120" required>
<input name="password" type="password" placeholder="Password" required>
<button class="btn"><?=$new?'Register':'Login'?></button>
<a href="login.php<?=$new?'':'?new=1'?>"><?=$new?'Have an account? Login':'Create a new account'?></a>
<a href="dashboard.php">Continue as guest</a></form>
<?php bottom();
