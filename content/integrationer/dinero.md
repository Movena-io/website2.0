---
title: Sådan forbinder I Movena med Dinero
description: Når Movena er forbundet med Dinero, kan I sende fakturakladder fra Movena til Dinero og se i Movena, når de er bogført og betalt.
updated: 2026-12-07
---

Der er intet at sætte op på forhånd: ingen kontoplan, momskoder eller bankkonto. Movena sætter alle linjer på Dineros standardkonto for salg, konto 1000, og Dinero klarer moms og betalingsbetingelser.

## Det skal I bruge

- En Movena-konto, hvor I er ejer eller administrator.
- Et Movena-abonnement, der omfatter [Mangler tekst: navnet på den del af abonnementet, der giver adgang til integrationer]. Ellers vises Integrationer ikke i menuen.
- Dinero Pro eller Dinero Total. Et firma uden Pro vises gråt med teksten "Kræver Dinero Pro" og kan ikke vælges.

## Sådan forbinder I

### 1. Gå til Integrationer

Log ind i Movena, og gå til Indstillinger. Vælg Integrationer, som er det sidste punkt under "Virksomhed". Dinero står under "Regnskabsprogrammer".

### 2. Tryk "Forbind Dinero"

Dinero-kortet viser "Ikke forbundet". Tryk "Forbind Dinero".

![Dinero-kortet i Movena med teksten "Ikke forbundet" og knappen "Forbind Dinero"](/integrationer/dinero/1-forbind-dinero.png)

### 3. Log ind i Dinero

I bliver sendt videre til Dineros login hos Visma. Log ind med det login, I bruger til Dinero.

![Vismas login-side med Movena øverst og feltet til e-mailadresse](/integrationer/dinero/2-log-ind.png)

### 4. Giv Movena adgang

Visma viser, hvad Movena beder om adgang til: at læse og skrive data i Dinero, og at forbindelsen kan holdes aktiv. Tryk "Accept". Herefter kommer I tilbage til Movena.

![Vismas side, hvor Movena beder om adgang, med knapperne "Accept" og "Cancel"](/integrationer/dinero/3-giv-adgang.png)

### 5. Vælg firmaet

Tilbage i Movena står der "I er logget ind i Dinero. Vælg det firma, Movena skal forbindes til." Under "Vælg firma i Dinero" trykker I "Vælg" ud for det rigtige firma.

![Dinero-kortet i Movena efter login, hvor I skal vælge firma](/integrationer/dinero/4-vaelg-firma.png)

## Sådan ser I, at det virker

Dinero-kortet viser "Forbundet" og "Forbundet til" efterfulgt af firmaets navn, hvem der forbandt det, og datoen.

## Sådan virker det bagefter

- Movena sender kun en fakturakladde til Dinero, når I selv trykker "Send kladde til Dinero".
- Findes kunden ikke i Dinero, opretter Movena den. Kunder, der allerede er i Dinero, bliver ikke ændret.
- Hvert kvarter tjekker Movena, om kladden er bogført, betalt, slettet eller krediteret i Dinero. Vil I se det med det samme, trykker I "Opdater fra Dinero".
- Movena bogfører aldrig en faktura og sender aldrig en faktura til kunden. Det gør I selv i Dinero.
- Én gang om året skal I logge ind i Dinero igen for at holde forbindelsen aktiv.

## Hvis noget går galt

- **"Login i Dinero blev afbrudt."** Login blev annulleret hos Dinero. Start forfra med "Forbind Dinero".
- **"Login tog for lang tid. Prøv igen."** Login skal gøres færdigt inden for 10 minutter.
- **"Login skal afsluttes i den browser, det blev startet i."** Gør hele forløbet færdigt i samme browser.
- **"Kun ejer og admin kan forbinde et regnskabsprogram."** Bed en ejer eller administrator i jeres Movena om at forbinde.
- **"Jeres login har ikke adgang til nogen firmaer i Dinero."** Log ind med et Dinero-login, der har adgang til jeres firma.
- **"Dinero svarede ikke. Prøv igen om lidt."** Vent et øjeblik, og prøv igen.
- **"Forbindelsen til Dinero er stoppet"** Login er udløbet, eller Movena har ikke kunnet hente data flere gange i træk. Tryk "Forbind igen".

## Sådan kobler I fra igen

1. Gå til Indstillinger og derefter Integrationer.
2. Tryk "Afbryd forbindelsen" på Dinero-kortet.
3. Bekræft ved at trykke "Afbryd forbindelsen" i dialogen "Afbryd forbindelsen til Dinero?". Har I kladder, der ikke er bogført, viser dialogen, hvor mange der bliver liggende i Dinero.

Movena viser "Forbindelsen er afbrudt", og kortet står igen som "Ikke forbundet". Der bliver ikke slettet noget, hverken i Dinero eller i Movena. Vil I forbinde til et andet Dinero-firma, skal I først afbryde forbindelsen og derefter forbinde igen.

## Brug for hjælp?

Ring på [+45 50 28 28 56](tel:+4550282856) eller skriv til [info@movena.io](mailto:info@movena.io).
