# Piattaforma Marketplace Edile: Imprese e Artigiani

Questo documento è una proposta di piano di sviluppo per creare un marketplace che metta in connessione Imprese Edili (che cercano professionisti per cantieri/lavori) e Artigiani (in cerca di commesse o collaborazioni). 

## User Review Required

> [!IMPORTANT]
> Prima di avviare il progetto e la stesura del codice, è fondamentale concordare le funzionalità della "Minimum Viable Product" (MVP) e lo stack tecnologico. Ti chiedo di leggere quanto segue e darmi il via libera o suggerire modifiche.

## Proposed Changes

Per la prima fase di sviluppo costruiremo un'interfaccia utente (UI) avanzata e reattiva, concentrandoci esclusivamente sull'aspetto visivo e sull'esperienza (che deve risultare estremamente "premium" e moderna). 

### 1. Stack Tecnologico
*   **Frontend**: React inizializzato con Vite (per velocità e performance ottimali).
*   **Stile (CSS)**: CSS Vanilla avanzato. Non useremo framework generici a meno di richieste specifiche. Questo ci permetterà di creare un design unico: ombreggiature morbide, effetti *glassmorphism*, focus sulle micro-animazioni e layout accattivante.
*   **Routing**: React Router per gestire la navigazione tra le schermate principali.
*   **Dati**: In questa fase useremo dei "mock data" (dati finti pre-caricati) per simulare l'interazione senza avere bisogno di un database e poterti mostrare visivamente e in tempi brevi la piattaforma funzionante.

### 2. Funzionalità MVP Coperte
*   **Landing Page**: Una pagina di presentazione dinamica con doppia call-to-action ("Sono un'Impresa", "Sono un Artigiano").
*   **Flusso di Navigazione base**: Possibilità di selezionare la vistà (Dashboard Impresa o Dashboard Artigiano).
*   **Area Impresa (Committente)**: 
    * Elenco degli annunci pubblicati.
    * Form per la creazione di una nuova richiesta (es. "Cercasi Piastrellista per Cantiere a Milano").
*   **Area Artigiano**:
    * Bacheca per sfogliare gli annunci delle imprese.
    * Bottone interattivo "Candidati" per simulare l'invio della disponibilità.

## Open Questions

> [!WARNING]
> 1. Sei d'accordo con il partire con una versione interamente front-end (Mock) per definire bene il design, per poi eventualmente collegare un database reale successivamente?
> 2. Per il design, hai in mente uno stile specifico? (Ad esempio: tema completamente "Dark" elegante, oppure un tema chiaro e brillante ispirato all'ingegneria e architettura con colori blu marine e arancione/giallo?)

## Verification Plan

### Manual Verification
- Inizializzerò il progetto Vite.
- Creerò i layout e avvierò il server di sviluppo locale.
- Potrai tu stesso navigare nel browser per dirmi se l'aspetto visivo soddisfa i requisiti di uno stile "premium" e se l'esperienza d'uso è all'altezza.
