# ThreadPalette

Give each BB project a recognizable place in the sidebar. Choose a colored icon or an emoji, adjust the project name, and browse conversations either inside a project or in a single newest-first list.

![Project appearance editor with selectable emoji and name controls](screenshots/appearance.png)

## Install

With BB 0.51.x installed, run:

```sh
bb plugin install git:https://github.com/TeodorArg/bb-plugin-threadpalette.git@v0.1.0
```

Select **ThreadPalette** as the thread list provider in BB if another provider is active.

## Use the sidebar

| Control | Action |
| --- | --- |
| Folder or project name | Expand or collapse the project's visible threads. |
| Pencil | Preview an icon or emoji, set the icon and name colors independently, or make the name bold. Save to apply. |
| Plus | Start a new thread in that project. |

On phones, the editor fills the screen and keeps its action buttons visible while you scroll. The editor includes eight icons, an emoji palette, and a field for an emoji from your keyboard. Appearance preferences are stored in the current browser profile. The editor labels are in Russian.

The sidebar highlights unread conversations. The plugin also uses BB's compact composer layout when the composer is collapsed. In iPhone Safari, an open BB page can show banners for other conversations when the BB push-notifications plugin emits web notices and browser notification permission has not been granted.

## Build locally

```sh
git clone https://github.com/TeodorArg/bb-plugin-threadpalette.git
cd bb-plugin-threadpalette
bb plugin build .
bb plugin install .
```

Created by [TeodorArg](https://github.com/TeodorArg).
