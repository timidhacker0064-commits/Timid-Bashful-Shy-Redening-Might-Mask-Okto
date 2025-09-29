<!DOCTYPE HTML>
<html lang="fr">
<head>
     <meta charset="UTF-8">
     <meta HTTP-equiv="X-UA-Compatible" content="IE=edge">
     <meta name="viewport" content="width=device-width, initial-scale=1.0">
     <title>Document</title>
     <script>const name (README) console.log(README)</script>
</head>
<body>
     #mainheader {
          color: red;
          background-color: midnightblue;
          font-size: 30px;
          text-align: center;
          font-weight: bold;
          font-family: "Time New Roman", serif;
      }
      
      <p>sudo bash -c "cat > /root/README_fix_ton_script.txt <<'EOF'
Contexte
- Problème : message récurrent \"zsh: aucun fichier ou dossier de ce nom: ./ton_script.sh\"
- Cause : entrée dans l'historique et contenu présent dans /var/www/*.txt ; hook zsh potentiellement défini.

Actions effectuées (sécuritaires)
1) Neutralisation temporaire des hooks zsh (session courante)
   preexec() { :; }
   precmd()  { :; }

2) Vérifications initiales
   ls -la /var/www
   stat /var/www/rapport.txt
   stat /var/www/extrait.txt

3) Recherche d'occurrences
   sudo grep -RIn --line-number \"ton_script.sh\" /root /home /etc /etc/profile.d /usr /var 2>/dev/null || true

4) Sauvegardes
   cp -v ~/.zshrc ~/.zshrc.bak
   sudo cp -v /etc/zsh/zshrc /etc/zsh/zshrc.bak
   cp -v ~/.zsh_history ~/.zsh_history.bak

5) Nettoyage et correction
   sed -i.bak '/ton_script.sh/ s/^/# /' ~/.zshrc
   sudo sed -i.bak '/ton_script.sh/ s/^/# /' /etc/zsh/zshrc

6) Nettoyage du contenu dans /var/www
   sudo sed -i.bak '/\.\/ton_script\.sh/d' /var/www/rapport.txt
   sudo sed -i.bak '/\.\/ton_script\.sh/d' /var/www/extrait.txt

7) Vérifications post-action
   ls -l /var/www/rapport.txt*
   sed -n '1,200p' /var/www/rapport.txt
   sed -n '1,200p' /var/www/extrait.txt
   exec zsh -l

Restauration (si nécessaire)
- Restaurer fichiers web depuis backups :
  sudo mv -v /var/www/rapport.txt.bak /var/www/rapport.txt
  sudo mv -v /var/www/extrait.txt.bak /var/www/extrait.txt

- Restaurer .zshrc :
  mv -v ~/.zshrc.bak ~/.zshrc

Archives
- Faire une archive des rapports :
  sudo tar -czvf /root/rapport_backups_\$(date +%F).tgz /var/www/rapport.txt* /var/www/extrait.txt*

Notes
- Sauvegardes (.bak) conservées pour restauration.
- Historique root sauvegardé: ~/.zsh_history.bak
EOF"</p>
    <h1>sudo ls -l /root/README_fix_ton_script.txt
        sudo less /root/README_fix_ton_script.txt</h1>
        <h2>align="center">
        <strong>⚠️ Attention — sécurité d'abord !</strong><br/>
        Ce projet est destiné à protéger vos propres scripts. Testez en environnement isolé et ne l'utilisez pas à des fins malveillantes. — <em>TimidHacker</em></h2>
        <img src="https://Images+de+souris+d'ordinateur&ia=images&iax=images&iai=https%3A%2F%2Fm.media-amazon.com%2Fimages%2FI%2F71IiXtVMEvL._AC_.jpg"width="10">
        <a href="https://Sécurité d'abord/amazon.ca"Amazon"souris+d'ordinateurs&ia=amazon.ca"</a>
        </header>
    </body>
</html>
    
