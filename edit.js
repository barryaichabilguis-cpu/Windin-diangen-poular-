/* Bouton « Modifier » — réservé à l'administrateur.
   Connexion par jeton d'accès personnel GitHub (fine-grained, Contenus : lecture/écriture).
   Le jeton reste dans la session du navigateur ; sans jeton valide, aucune modification possible.
   Deux enregistrements : 💾 copie locale téléchargée, ☁️ publication directe sur le site (commit). */
/* [DESACTIVE] Bouton de modification temporairement retiré à la demande du propriétaire du site.
   Pour réactiver : supprimer la ligne "return;" ci-dessous. */
return;
(function () {
  var DOC_PAGES = ['labo4.html', 'terminologie.html', 'coran.html', 'coran-complet.html'];
  var isLecon = /\/lecons\//.test(location.pathname);
  var page = location.pathname.split('/').pop() || 'index.html';
  if (!isLecon && DOC_PAGES.indexOf(page) === -1) return;
  var main = document.querySelector('main');
  if (!main) return;

  var REPO = 'barryaichabilguis-cpu/Windin-diangen-poular-';
  var BRANCH = 'main';
  var API = 'https://api.github.com';

  var bar = document.createElement('div');
  bar.className = 'editbar';

  var edit = document.createElement('button');
  edit.className = 'btn'; edit.type = 'button';
  edit.textContent = isLecon ? '\u270f\ufe0f Modifier la leçon (admin)' : '\u270f\ufe0f Modifier ce document (admin)';

  var quit = document.createElement('button');
  quit.className = 'btn secondary'; quit.type = 'button'; quit.style.display = 'none';
  quit.textContent = '\u2716 Quitter la modification';

  var save = document.createElement('button');
  save.className = 'btn'; save.type = 'button'; save.style.display = 'none';
  save.textContent = '\ud83d\udcbe Enregistrer la copie modifiée';

  var pub = document.createElement('button');
  pub.className = 'btn'; pub.type = 'button'; pub.style.display = 'none';
  pub.textContent = '\u2601\ufe0f Publier sur le site (admin)';

  var hint = document.createElement('p');
  hint.className = 'small'; hint.style.display = 'none';

  var loginBox = document.createElement('div');
  loginBox.className = 'card'; loginBox.style.display = 'none';
  loginBox.innerHTML = '<p><b>\U0001f510 Connexion administrateur</b></p>'
    + '<p class="fr">La modification est r\u00e9serv\u00e9e \u00e0 l\u2019administrateur. Entrez votre jeton d\u2019acc\u00e8s personnel GitHub (fine-grained, permission <b>Contenus : lecture et \u00e9criture</b> sur ce d\u00e9p\u00f4t). Le jeton reste dans votre navigateur, il n\u2019est jamais enregistr\u00e9 sur le site.</p>'
    + '<input id="admin-token-in" type="password" placeholder="github_pat_\u2026 ou ghp_\u2026" autocomplete="off" dir="ltr">'
    + '<button class="btn" id="btn-admin-connect" type="button">\U0001f513 Se connecter</button>'
    + '<p class="small" id="admin-token-state"></p>';

  bar.appendChild(edit);
  bar.appendChild(quit);
  bar.appendChild(save);
  bar.appendChild(pub);
  bar.appendChild(hint);
  bar.appendChild(loginBox);
  main.insertBefore(bar, main.firstChild);

  var on = false;
  function token() { return sessionStorage.getItem('admin-token') || ''; }
  function api(method, path, body, raw, cb) {
    var xhr = new XMLHttpRequest();
    xhr.open(method, API + '/repos/' + REPO + (path ? '/' + path : ''));
    xhr.setRequestHeader('Authorization', 'Bearer ' + token());
    xhr.setRequestHeader('Accept', raw ? 'application/vnd.github.raw' : 'application/vnd.github+json');
    if (body) xhr.setRequestHeader('Content-Type', 'application/json');
    xhr.onload = function () {
      if (xhr.status >= 200 && xhr.status < 300) {
        cb(null, raw ? xhr.responseText : (xhr.responseText ? JSON.parse(xhr.responseText) : null));
      } else {
        var msg = xhr.status + ' ' + xhr.statusText;
        try { msg = JSON.parse(xhr.responseText).message || msg; } catch (e) {}
        cb(msg);
      }
    };
    xhr.onerror = function () { cb('Erreur réseau'); };
    xhr.send(body ? JSON.stringify(body) : null);
  }
  function b64(s) {
    var u = new TextEncoder().encode(s), b = '';
    for (var i = 0; i < u.length; i++) b += String.fromCharCode(u[i]);
    return btoa(b);
  }
  function setState(t) { loginBox.querySelector('#admin-token-state').textContent = t; }

  function requireLogin(cb) {
    if (token()) { cb(); return; }
    loginBox.style.display = '';
    setState('');
    loginBox.querySelector('#admin-token-in').focus();
    loginBox.querySelector('#btn-admin-connect').onclick = function () {
      var v = loginBox.querySelector('#admin-token-in').value.trim();
      if (!v) { setState('Entrez votre jeton.'); return; }
      sessionStorage.setItem('admin-token', v);
      setState('Vérification…');
      api('GET', '', null, false, function (err, repo) {
        if (err || !repo.permissions || !repo.permissions.push) {
          sessionStorage.removeItem('admin-token');
          setState('Jeton invalide ou sans droit d\u2019écriture : seul un administrateur peut modifier. (' + (err || 'pas de permission push') + ')');
          return;
        }
        loginBox.style.display = 'none';
        cb();
      });
    };
  }

  function setMode(v) {
    on = v;
    if (v) { main.setAttribute('contenteditable', 'true'); }
    else { main.removeAttribute('contenteditable'); }
    edit.style.display = v ? 'none' : '';
    quit.style.display = v ? '' : 'none';
    save.style.display = v ? '' : 'none';
    pub.style.display = v ? '' : 'none';
    hint.style.display = v ? '' : 'none';
    if (v) {
      hint.textContent = '\u2139 Mode modification activ\u00e9 (administrateur) : touchez le texte pour l\u2019\u00e9diter. \u2601\ufe0f publie directement sur le site (~1 min) ; \ud83d\udcbe t\u00e9l\u00e9charge une copie locale.';
    }
  }

  function serialize() {
    var was = on; setMode(false);
    var html = '<!DOCTYPE html>\n' + document.documentElement.outerHTML;
    if (was) setMode(true);
    return html;
  }

  edit.addEventListener('click', function () { requireLogin(function () { setMode(true); main.focus(); }); });
  quit.addEventListener('click', function () { setMode(false); });

  save.addEventListener('click', function () {
    var blob = new Blob([serialize()], { type: 'text/html;charset=utf-8' });
    var a = document.createElement('a');
    a.href = URL.createObjectURL(blob);
    a.download = page;
    document.body.appendChild(a);
    a.click();
    setTimeout(function () { URL.revokeObjectURL(a.href); a.remove(); }, 500);
  });

  pub.addEventListener('click', function () {
    if (!confirm('Publier vos modifications de ' + page + ' sur le site (commit sur ' + BRANCH + ') ?')) return;
    hint.textContent = '\u2601\ufe0f Publication…';
    var html = serialize();
    var put = function (sha) {
      api('PUT', 'contents/' + (isLecon ? 'lecons/' : '') + page, {
        message: 'Modification de ' + page + ' (admin)',
        content: b64(html),
        sha: sha,
        branch: BRANCH
      }, false, function (err) {
        hint.textContent = err ? ('\u274c \u00c9chec : ' + err) : '\u2713 Publi\u00e9 sur le site \u2014 en ligne en ~1 minute.';
      });
    };
    api('GET', 'contents/' + (isLecon ? 'lecons/' : '') + page + '?ref=' + BRANCH, null, false, function (err, meta) {
      put(err ? null : meta.sha);
    });
  });
})();
