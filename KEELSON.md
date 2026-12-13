# KEELSON.md: what this fork owns

This is a soft fork of `pingdotgg/t3code` (MIT). Upstream is the engine; this fork owns only the look
and four small behaviour choices. Rebase weekly onto `upstream/main`.

## Ours (new, rebases never conflict)

- `apps/web/src/keelson/keelson.css`: Style 3 type (Satoshi, Commit Mono), the darkened wallpaper behind
  frosted glass panels, squircle-ish radii, the spring as the default transition curve, and the no-ellipsis
  rule (`.truncate` and `text-ellipsis` wrap instead).
- `apps/web/src/keelson/keelsonTheme.ts`: the one palette, dark only, Style 3 tokens. Gold is the person's
  bubble and the send button; amber is `warning` (due); danger and ok are status colours.
- `apps/web/src/keelson/icons.tsx`: every name the app imports from `lucide-react`, drawn with Phosphor.
- `apps/web/src/keelson/fonts/`: Satoshi and Commit Mono (licences alongside), copied from `shell/aegis/fonts`.
- `apps/web/src/keelson/wallpaper/keelson-wallpaper.jpg`: his current desktop wallpaper, darkened to 50%,
  resized to 1920 wide.

## Upstream files we touch, and why

Small, deliberate edits. A conflict in one of these is expected; keep the change, not the upstream text.

| File                                                                                   | Why                                                                                                                                                                                     |
| -------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `apps/web/src/main.tsx`                                                                | Imports `keelson/keelson.css` after `index.css`, so Style 3 wins by order.                                                                                                              |
| `apps/web/tsconfig.json`                                                               | `lucide-react` path points at `keelson/icons.tsx`: Phosphor for every existing icon import, no call-site edits.                                                                         |
| `apps/web/package.json`, `pnpm-lock.yaml`                                              | Drop `lucide-react`, add `@phosphor-icons/react`.                                                                                                                                       |
| `apps/web/src/lib/lucideIconByName.ts`                                                 | The project icon picker reads Keelson's icon set (`icons`) instead of all of Lucide.                                                                                                    |
| `apps/web/src/themePalette.ts`                                                         | Keelson is the only theme: every stored preference resolves to it, and the appearance is always dark.                                                                                   |
| `apps/web/src/components/ui/toast.tsx`                                                 | No toast stack. The manager API is unchanged (546 call sites); only error and warning toasts are drawn, as one short title with a close button. Other toasts are closed as they arrive. |
| `apps/web/src/components/ui/toast.browser.test.tsx`                                    | Tests the rule above.                                                                                                                                                                   |
| `apps/web/src/components/ui/toast.logic.ts`                                            | Deleted: only the old stacked toast renderer used it.                                                                                                                                   |
| `apps/web/src/hooks/useThreadActionMenu.ts`                                            | Delete archives the thread into Recently Deleted, so Ctrl+Z (`thread.undo`) brings it back. No confirm dialog for an undoable action.                                                   |
| `apps/web/src/components/settings/ArchivedThreadsPanel.tsx`                            | The archived list is Recently Deleted: Restore, Delete Forever, and "Nothing recently deleted".                                                                                         |
| `apps/web/src/components/settings/settingsSearch.ts`                                   | The settings entry is titled "Recently deleted".                                                                                                                                        |
| `apps/web/src/components/settings/SettingsSidebarNav.tsx`                              | The snapshot-settings icon is Phosphor's Camera (the custom Lucide factory is gone).                                                                                                    |
| `apps/web/src/components/chat/ChatComposer.tsx`, `apps/web/src/composerPlaceholder.ts` | Composer placeholder reads "Message", not an explanation of the @, $ and / triggers.                                                                                                    |
| `apps/web/src/connection/platform.ts`                                                  | Middle-dot separator removed from a visible label.                                                                                                                                      |
| `apps/web/src/components/chat/DraftHeroHeadline.tsx`                                   | No "or start without a project" link under the draft heading; Start without a project stays in the palette and the sidebar.                                                             |
| `apps/web/src/components/chat/DraftHeroHeadline.browser.test.tsx`                      | Deleted: its only test drove the removed link.                                                                                                                                          |
| `apps/web/src/components/chat/MessagesTimeline.tsx`                                    | No "No messages yet" empty state under an empty thread; the composer is the empty state.                                                                                                |

Middle-dot separators removed (the rule "no `·` separators"; each line was a join or a dot between two
items, replaced by a comma, a gap or a line break). Files:

- `apps/web/src/components/AddProjectToMachineDialog.tsx`
- `apps/web/src/components/BranchToolbarEnvModeSelector.tsx`
- `apps/web/src/components/BranchToolbarEnvironmentSelector.tsx`
- `apps/web/src/components/ChatView.tsx`
- `apps/web/src/components/CommandPalette.logic.ts`
- `apps/web/src/components/CommandPalettePortForwardItems.tsx`
- `apps/web/src/components/CommandPaletteProjectItems.tsx`
- `apps/web/src/components/CommandPaletteResults.tsx`
- `apps/web/src/components/ComposerContextPermissions.tsx`
- `apps/web/src/components/ProviderUpdateLaunchNotification.logic.ts`
- `apps/web/src/components/PullRequestThreadDialog.tsx`
- `apps/web/src/components/RightPanelTabs.tsx`
- `apps/web/src/components/ThreadCommandSubtitle.tsx`
- `apps/web/src/components/ThreadStatusIndicators.tsx`
- `apps/web/src/components/auth/ConnectAgentSurface.tsx`
- `apps/web/src/components/chat/ChatMarkdownMedia.tsx`
- `apps/web/src/components/chat/ComposerBanner.tsx`
- `apps/web/src/components/chat/ComposerPendingUserInputPanel.tsx`
- `apps/web/src/components/chat/ComposerUsageLimits.tsx`
- `apps/web/src/components/chat/FeedbackRequestCard.tsx`
- `apps/web/src/components/chat/HandoffRequestCard.tsx`
- `apps/web/src/components/chat/LinkedThreadPane.tsx`
- `apps/web/src/components/chat/MessagesTimeline.tsx`
- `apps/web/src/components/chat/NativeChildWorkDialog.tsx`
- `apps/web/src/components/chat/ProviderModelPicker.tsx`
- `apps/web/src/components/chat/SecretRequestCard.tsx`
- `apps/web/src/components/chat/SideThreadPane.tsx`
- `apps/web/src/components/chat/SubagentTooltipContent.tsx`
- `apps/web/src/components/chat/ThreadActivityBanners.tsx`
- `apps/web/src/components/chat/ThreadAutomationsPanel.tsx`
- `apps/web/src/components/chat/ThreadDetailsMachineLoad.tsx`
- `apps/web/src/components/chat/ThreadDetailsUsage.tsx`
- `apps/web/src/components/chat/ThreadRelationshipsControl.tsx`
- `apps/web/src/components/chat/ThreadServersPanel.tsx`
- `apps/web/src/components/chat/ThreadStatusLine.tsx`
- `apps/web/src/components/chat/ThreadSubagentsPanel.tsx`
- `apps/web/src/components/chat/TimelineOverlays.tsx`
- `apps/web/src/components/chat/TimelineSystemDivider.tsx`
- `apps/web/src/components/chat/TimelineUserMessageRow.tsx`
- `apps/web/src/components/chat/TimelineWorkGroupRows.tsx`
- `apps/web/src/components/chat/TriageDraftHero.tsx`
- `apps/web/src/components/chat/UserMessageReviewCommentCard.tsx`
- `apps/web/src/components/chat/V2LifecycleRow.tsx`
- `apps/web/src/components/chat/WorkspaceEntryIcon.tsx`
- `apps/web/src/components/chat/useComposerAttachmentIntake.ts`
- `apps/web/src/components/chat/useComposerMenuItems.ts`
- `apps/web/src/components/chat/useHandoffProject.tsx`
- `apps/web/src/components/clerk/MobileClientsUserProfilePage.logic.ts`
- `apps/web/src/components/clerk/T3ChatUserProfilePage.tsx`
- `apps/web/src/components/clerk/T3ConnectUserProfilePage.tsx`
- `apps/web/src/components/cloud/CloudEnvironmentConnectList.tsx`
- `apps/web/src/components/composerContextPresentation.tsx`
- `apps/web/src/components/device/DevicePanel.tsx`
- `apps/web/src/components/device/DeviceWorkspace.tsx`
- `apps/web/src/components/files/BinaryViewer.tsx`
- `apps/web/src/components/files/EpubViewer.tsx`
- `apps/web/src/components/files/LargeTextViewer.tsx`
- `apps/web/src/components/files/NotebookPreview.tsx`
- `apps/web/src/components/files/OfficeViewer.tsx`
- `apps/web/src/components/files/OpenXmlOfficeViewer.tsx`
- `apps/web/src/components/issue/IssueDetailPanel.tsx`
- `apps/web/src/components/issue/IssueLinkPreview.tsx`
- `apps/web/src/components/issue/IssueListFilterPickers.tsx`
- `apps/web/src/components/issue/IssuesPage.tsx`
- `apps/web/src/components/mcp/UseInAnotherAppDialog.tsx`
- `apps/web/src/components/media/MediaVideoPlayer.tsx`
- `apps/web/src/components/onboarding/WelcomeAgentSetup.tsx`
- `apps/web/src/components/onboarding/WelcomePage.tsx`
- `apps/web/src/components/preview/PreviewChromeRow.tsx`
- `apps/web/src/components/preview/PreviewRecentUrlCard.tsx`
- `apps/web/src/components/preview/ThreadPreviewMiniPlayer.tsx`
- `apps/web/src/components/promptLinks/HostedPromptLinkLanding.tsx`
- `apps/web/src/components/pullRequest/PullRequestCodeTab.tsx`
- `apps/web/src/components/pullRequest/PullRequestLabelPicker.tsx`
- `apps/web/src/components/pullRequest/PullRequestLinkPreview.tsx`
- `apps/web/src/components/pullRequest/PullRequestListFilters.tsx`
- `apps/web/src/components/pullRequest/PullRequestReviewAnnotation.tsx`
- `apps/web/src/components/pullRequest/PullRequestStackLayerContent.tsx`
- `apps/web/src/components/pullRequest/PullRequestStackMenu.tsx`
- `apps/web/src/components/pullRequest/PullRequestSummaryTab.tsx`
- `apps/web/src/components/pullRequest/PullRequestTimelineTab.tsx`
- `apps/web/src/components/pullRequest/ThreadPullRequestsPanel.tsx`
- `apps/web/src/components/pullRequest/pullRequestDetail.logic.ts`
- `apps/web/src/components/pullRequest/pullRequestPresentation.tsx`
- `apps/web/src/components/settings/AcpSessionManagementSection.tsx`
- `apps/web/src/components/settings/AddProviderInstanceDialog.tsx`
- `apps/web/src/components/settings/AuthorizedClientsSettings.tsx`
- `apps/web/src/components/settings/CodexSetupSection.tsx`
- `apps/web/src/components/settings/ConnectDeviceApprovalSettings.tsx`
- `apps/web/src/components/settings/ConnectionDiagnosisDetails.tsx`
- `apps/web/src/components/settings/ConnectionsSettings.logic.ts`
- `apps/web/src/components/settings/ConnectionsSettings.tsx`
- `apps/web/src/components/settings/DeviceSourcesSettings.tsx`
- `apps/web/src/components/settings/EnvironmentRoutesList.tsx`
- `apps/web/src/components/settings/EnvironmentsMap.tsx`
- `apps/web/src/components/settings/EnvironmentsMapDetails.tsx`
- `apps/web/src/components/settings/LinkedEnvironmentsSettings.tsx`
- `apps/web/src/components/settings/LoadBalancingSettings.tsx`
- `apps/web/src/components/settings/OpenSourceLicenses.tsx`
- `apps/web/src/components/settings/ProjectActionsList.tsx`
- `apps/web/src/components/settings/ProjectSettingsPanel.tsx`
- `apps/web/src/components/settings/ProjectWorktreeLayoutSettings.tsx`
- `apps/web/src/components/settings/ProviderInstanceCard.tsx`
- `apps/web/src/components/settings/ProviderModelsSection.tsx`
- `apps/web/src/components/settings/ProviderSettingsPanel.tsx`
- `apps/web/src/components/settings/PullRequestRoutingSettings.tsx`
- `apps/web/src/components/settings/ResourceTelemetryDiagnostics.tsx`
- `apps/web/src/components/settings/SavedEnvironmentRows.tsx`
- `apps/web/src/components/settings/ScheduledTasksSettings.tsx`
- `apps/web/src/components/settings/SecretsSettings.logic.ts`
- `apps/web/src/components/settings/SecretsSettings.tsx`
- `apps/web/src/components/settings/SettingInheritance.tsx`
- `apps/web/src/components/settings/SettingsScopeNotice.tsx`
- `apps/web/src/components/settings/SettingsScopeSentence.tsx`
- `apps/web/src/components/settings/SidebarRowLayoutRow.tsx`
- `apps/web/src/components/settings/SimlockDeviceHostEditor.tsx`
- `apps/web/src/components/settings/SnoozePresetsSettings.tsx`
- `apps/web/src/components/settings/SourceControlAppSignInSettings.tsx`
- `apps/web/src/components/settings/SourceControlSettings.tsx`
- `apps/web/src/components/settings/StorageSettings.tsx`
- `apps/web/src/components/settings/TelemetryExportSettings.tsx`
- `apps/web/src/components/settings/TextGeneratorsSettings.tsx`
- `apps/web/src/components/settings/ThemeEditorPanel.tsx`
- `apps/web/src/components/settings/ThemeSearchSection.tsx`
- `apps/web/src/components/settings/UsageProviderSettings.tsx`
- `apps/web/src/components/settings/VoiceSettingsPanel.tsx`
- `apps/web/src/components/settings/providerStatus.ts`
- `apps/web/src/components/settings/settingsScope.ts`
- `apps/web/src/components/settings/settingsScopeAxis.ts`
- `apps/web/src/components/settings/toolsSettings.logic.ts`
- `apps/web/src/components/sidebar/SidebarHostPressureWarning.tsx`
- `apps/web/src/components/sidebar/SidebarThreadRow.tsx`
- `apps/web/src/components/sidebar/SidebarUpdateReleaseNotes.tsx`
- `apps/web/src/components/sidebar/UpdateEverythingDialog.tsx`
- `apps/web/src/components/ui/toast.browser.test.tsx`
- `apps/web/src/components/usage/UsageLimits.tsx`
- `apps/web/src/components/usage/UsageLimitsPooled.tsx`
- `apps/web/src/components/usage/UsageModelDialog.tsx`
- `apps/web/src/components/usage/UsagePage.tsx`
- `apps/web/src/components/usage/UsagePriceOverrides.tsx`
- `apps/web/src/components/usage/UsageShareBar.tsx`
- `apps/web/src/components/workflows/WorkflowInbox.tsx`
- `apps/web/src/components/workflows/WorkflowReferences.tsx`
- `apps/web/src/components/workflows/WorkflowRunFeed.tsx`
- `apps/web/src/components/workflows/WorkflowRunProgress.tsx`

## Known gaps (not done yet)

- Middle dots remain in about four places kept on purpose: a comment in `FileSearchResults.tsx`, a
  masking regex in `pullRequestDetail.logic.ts`, and the quoted session name in
  `LinkedEnvironmentsSettings.tsx` (the server creates that name). Also the bulk thread delete in
  `Sidebar.tsx` still hard-deletes with its old confirm.
- Meta lines still on screen: "or start without a project" under the new-thread headline, and the composer
  footer row (Current checkout, branch, Full access). They are real controls, so they are quieter, not gone.
- Translation catalogs under `apps/web/src/i18n/translations` are not regenerated for the new English
  strings; they show in English until `vp run i18n:generate`.
- The desktop update prompt used a toast; it is no longer drawn. Check for updates in Settings.
- Telemetry is off by launcher environment (`T3CODE_TELEMETRY_ENABLED=false`, `T3CODE_OTEL_SDK_DISABLED=true`),
  not by a code change.

## Rebase notes

Conflicts most likely in `ui/toast.tsx`, `themePalette.ts` and `useThreadActionMenu.ts`. For each, keep the
Keelson behaviour and take upstream's other changes. The separator list above is where a rebase may pick
up new dots; remove them the same way.
