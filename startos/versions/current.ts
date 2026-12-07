import { IMPOSSIBLE, VersionInfo } from '@start9labs/start-sdk'

export const current = VersionInfo.of({
  version: '1.23.9:0',
  releaseNotes: {
    en_US:
      'Updates the server to 1.23.9 and the Web App to 3.203.7, with clearer errors on file attachments after a subscription expires, fixes to Evernote imports, updated bundled editors and translation fixes. Valkey is updated to 9.2.1.',
    es_ES:
      'Actualiza el servidor a 1.23.9 y la Web App a 3.203.7, con errores más claros en los archivos adjuntos tras caducar una suscripción, correcciones en las importaciones de Evernote, editores integrados actualizados y correcciones de traducción. Valkey se actualiza a 9.2.1.',
    de_DE:
      'Aktualisiert den Server auf 1.23.9 und die Web App auf 3.203.7, mit klareren Fehlermeldungen bei Dateianhängen nach Ablauf eines Abonnements, Korrekturen beim Evernote-Import, aktualisierten mitgelieferten Editoren und Übersetzungskorrekturen. Valkey wird auf 9.2.1 aktualisiert.',
    pl_PL:
      'Aktualizuje serwer do wersji 1.23.9 i Web App do wersji 3.203.7: czytelniejsze błędy załączników po wygaśnięciu subskrypcji, poprawki importu z Evernote, zaktualizowane wbudowane edytory i poprawki tłumaczeń. Valkey zaktualizowano do wersji 9.2.1.',
    fr_FR:
      "Met à jour le serveur en 1.23.9 et la Web App en 3.203.7, avec des erreurs plus claires sur les pièces jointes après l'expiration d'un abonnement, des corrections des imports Evernote, des éditeurs intégrés mis à jour et des corrections de traduction. Valkey passe en 9.2.1.",
  },
  migrations: {
    up: async () => {},
    down: IMPOSSIBLE,
  },
})
