# 707 - Gruppövning

## Säkerhetsförbättningar

- Bytt InnerHTML till textContent
- Varför? Stoppar körning av HTML/JS från användaren.

## Inputvalidering

- La till required, längdkrav, regex och enkel JS-validering.
- Varför? Hindrar tomma eller ogiltiga värden.

## Känslig data

- Tog bort lösenordfrån localStorage
- Spara token i sessionStorage
- Varför? Minska risk för datastöld

## Felmeddelanden

- Ändrade till generlla meddelanden
- Varför? Undvika att avslöa känslig info
