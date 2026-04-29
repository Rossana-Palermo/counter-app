# Counter App

Progetto sviluppato per il corso di JavaScript di Start2Impact University.

## Demo

**[Apri l'applicazione](https://IL-TUO-LINK-NETLIFY.netlify.app)**

---

## Descrizione

Applicazione web che implementa un counter interattivo. L'interfaccia è costruita interamente tramite manipolazione del DOM in JavaScript puro, senza l'utilizzo di framework o librerie esterne.

---

## Funzionalità

- Incremento e decremento del valore tramite i pulsanti + e −
- Step size configurabile: ogni click incrementa/decrementa di un valore personalizzabile
- Reset completo del counter e della cronologia
- Salvataggio automatico in localStorage (il valore persiste al refresh della pagina)
- Cronologia delle ultime 10 operazioni con orario
- Statistiche in tempo reale: operazioni totali, valore massimo e minimo raggiunti
- Scorciatoie da tastiera: freccia su/giù per incrementare e decrementare, R per il reset

---

## Tecnologie utilizzate

- HTML5
- CSS3
- JavaScript ES6+

Nessun framework, nessuna libreria. Solo JavaScript vanilla con manipolazione diretta del DOM.

---

## Struttura del progetto

```
counter-app/
├── index.html
├── app.js
└── README.md
```

Il file `index.html` contiene solo lo scheletro della pagina. Tutti gli elementi dell'interfaccia vengono creati dinamicamente da `app.js` tramite `document.createElement` e `appendChild`.

---

## Come eseguire in locale

```bash
git clone https://github.com/Rossana-Palermo/counter-app.git
cd counter-app
# Apri index.html nel browser
```

---

Sviluppato da Rossana — Start2Impact University