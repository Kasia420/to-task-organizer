// Most między stroną TO a częścią aplikacji, która rozmawia z Moodle. Strona dostaje tylko te funkcje: Moodle, Gmail (tylko do odczytu), Asystent (Claude), otwieranie tekstu w Safari obok TO i listę plików z folderu projektu.
const { contextBridge, ipcRenderer, webUtils } = require('electron');
contextBridge.exposeInMainWorld('TO', {
  moodle: {
    status: () => ipcRenderer.invoke('moodle:status'),
    connect: () => ipcRenderer.invoke('moodle:connect'),
    sync: () => ipcRenderer.invoke('moodle:sync'),
    disconnect: () => ipcRenderer.invoke('moodle:disconnect'),
    setSite: (adres, jezyk) => ipcRenderer.invoke('moodle:setSite', adres, jezyk),   // adres Twojego Moodle; TO najpierw sprawdza, czy to Moodle (3.12)
    login: (user, pass, jezyk) => ipcRenderer.invoke('moodle:login', { user, pass, j: jezyk }),   // 3.12: Moodle z logowaniem w aplikacji (login i hasło raz; TO trzyma tylko klucz)
    scanTasks: () => ipcRenderer.invoke('moodle:scanTasks'),
    onProgress: cb => { const h = (e, t) => cb(t); ipcRenderer.on('moodle:progress', h); return () => ipcRenderer.removeListener('moodle:progress', h); }
  },
  claude: {
    status: () => ipcRenderer.invoke('claude:status'),
    setKey: key => ipcRenderer.invoke('claude:setKey', key),
    removeKey: () => ipcRenderer.invoke('claude:removeKey'),
    send: (text, context) => ipcRenderer.invoke('claude:send', { text, context }),
    stop: () => ipcRenderer.invoke('claude:stop'),
    reset: () => ipcRenderer.invoke('claude:reset'),
    toolResult: (id, result) => ipcRenderer.invoke('claude:toolResult', { id, result }),   // wynik narzędzia Asystenta wraca do Claude'a
    onEvent: cb => { const h = (e, d) => cb(d); ipcRenderer.on('claude:event', h); return () => ipcRenderer.removeListener('claude:event', h); }
  },
  ai: {   // który model ma Asystent: claude | gemini | openai | local; klucze Gemini i OpenAI (szyfrowane jak klucz Claude'a)
    setProvider: p => ipcRenderer.invoke('ai:setProvider', p),
    setKey: (p, klucz) => ipcRenderer.invoke('ai:setKey', p, klucz),
    removeKey: p => ipcRenderer.invoke('ai:removeKey', p),
    local: () => ipcRenderer.invoke('ai:local'),
    setModel: (p, m) => ipcRenderer.invoke('ai:setModel', p, m),   // 3.12: który model lokalny (Ollama)
    test: (p, jezyk) => ipcRenderer.invoke('ai:test', p, jezyk)   // 3.12: próbna wiadomość do wybranego modelu
  },
  ics: {   // 3.12 krok 6: kalendarze z linku .ics, tylko odczyt; linki zostają w części aplikacji
    list: () => ipcRenderer.invoke('ics:list'),
    add: (url, name, j) => ipcRenderer.invoke('ics:add', { url, name, j }),
    remove: id => ipcRenderer.invoke('ics:remove', id),
    events: j => ipcRenderer.invoke('ics:events', { j })
  },
  gmail: {   // Gmail tylko do odczytu; hasło aplikacji zostaje w części aplikacji, nie w stronie
    status: () => ipcRenderer.invoke('gmail:status'),
    connect: (user, pass, j) => ipcRenderer.invoke('gmail:connect', { user, pass, j }),   // 3.12: j = język komunikatów
    disconnect: () => ipcRenderer.invoke('gmail:disconnect'),
    sync: ile => ipcRenderer.invoke('gmail:sync', { ile }),
    open: thread => ipcRenderer.invoke('gmail:open', { thread }),
    alerty: () => ipcRenderer.invoke('gmail:alerty')   // 3.12 krok 5: alerty o pracy, tylko odczyt
  },
  ikona: nazwa => ipcRenderer.invoke('ikona:ustaw', nazwa),   // ikona w Docku: kamien | dzien | noc
  okno: {
    web: url => ipcRenderer.invoke('okno:web', url),   // 3.12: strona logowania / kluczy w oknie TO (Tutoriale)
    obok: url => ipcRenderer.invoke('okno:obok', url)   // tekst w Safari po prawej, TO po lewej
  },
  pliki: {
    lista: (folder, extra) => ipcRenderer.invoke('pliki:lista', folder, extra),   // pliki z folderu projektu (University → Projects), tylko do odczytu
    czytaj: url => ipcRenderer.invoke('pliki:czytaj', url),   // bajty PDF-a do pokazu slajdów (kino)
    folder: f => ipcRenderer.invoke('pliki:folder', f),
    nowyFolder: nazwa => ipcRenderer.invoke('pliki:nowyFolder', nazwa),
    folderPracy: () => ipcRenderer.invoke('pliki:folderPracy'),   // Documents → TO work
    wybierz: () => ipcRenderer.invoke('pliki:wybierz'),   // okno wyboru plików
    dodaj: (folder, sciezki) => ipcRenderer.invoke('pliki:dodaj', folder, sciezki),   // kopia plików do folderu
    usun: url => ipcRenderer.invoke('pliki:usun', url),   // plik do Kosza
    sciezka: plik => { try { return webUtils.getPathForFile(plik); } catch (e) { return ''; } },   // ścieżka przeciągniętego pliku   // nowy folder projektu w Dokumentach
    notatka: (folder, tytul, tekst) => ipcRenderer.invoke('pliki:notatka', folder, tytul, tekst),   // notatka .txt w folderze projektu   // folder projektu w Finderze
    miniatura: url => ipcRenderer.invoke('pliki:miniatura', url)   // miniatura pliku (QuickLook), jako obrazek PNG
  }
});
