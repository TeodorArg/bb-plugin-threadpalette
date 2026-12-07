# ThreadPalette

![Requires BB 0.51.x](https://img.shields.io/badge/BB-0.51.x-5745A0) ![Project settings sync across devices](https://img.shields.io/badge/project_settings-synced-167D72)

Give each project its own icon or emoji in the BB sidebar. Expand a project to browse its conversations, or scroll to **All threads** to see the newest conversations across projects.

<img src="screenshots/sidebar.png" alt="BB sidebar with project icons, pencil and plus buttons, and the All threads list" width="520">

[Install](#install) · [Sidebar controls](#sidebar-controls) · [Project appearance](#project-appearance) · [Build from source](#build-from-source)

## Install

Run this command on the machine that hosts your BB server:

```sh
bb plugin install git:https://github.com/TeodorArg/bb-plugin-threadpalette.git@v0.1.3
```

Open the sidebar. If you see **Projects** above **All threads**, ThreadPalette is active. To switch from another layout, open **Settings > Appearance**. Under **Interface**, set **Sidebar thread list** to **Projects and threads**. You can also select it with the BB CLI:

```sh
bb settings ui set sidebar.threadListProvider threadpalette/projects
```

## Sidebar controls

| Select | What happens |
| --- | --- |
| Project name, icon, or chevron | Expands or collapses that project's threads. |
| Pencil | Opens **Project appearance** for that project. |
| Plus | Opens the composer for a new thread in that project. |

Both lists highlight unread conversations, omit hidden and archived threads, and sort threads by creation time. **All threads** also shows the project name beside each conversation.

## Project appearance

Select the pencil beside a project. The preview at the top shows how its icon and name will look together.

| Control | What you can change |
| --- | --- |
| **Icon** | Pick one of eight icons. Select the **Icon color** swatch to open your device's color picker. |
| **Emoji** | Choose one of 16 emoji or enter one from your keyboard in **Custom emoji**. |
| **Name color** | Set the text color independently of the icon. |
| **Bold project name** | Turn bold text on or off for this project. |

Choose **Save** to apply the preview or **Cancel** to discard it. To restore this project's defaults, select **Reset**, then **Save**.

On a phone, the editor fills the screen. The options scroll while the action buttons stay in reach.

<img src="screenshots/appearance.png" alt="Mobile appearance editor with a rocket icon, separate icon and name colors, and a bold project name" width="340">

### Using more than one device

Your BB server stores each project's appearance. A change you save on your phone also appears on desktops and other clients connected to that server.

If you used a version that stored colors and icons in the browser, open the updated sidebar in that browser to import them. ThreadPalette imports a project's browser settings only if the server has no saved settings or reset for that project.

## Other changes in BB

- **Composer:** BB uses its compact layout when the composer is collapsed, including in wide chat panes.
- **iPhone Safari:** While BB is visible, a banner can take you to another thread that has a notification. This uses web notices from BB's push-notifications plugin when browser notification permission has not been granted.

## Build from source

ThreadPalette is written in JavaScript and CSS. BB provides the plugin SDK and React runtime, and its CLI builds the plugin without a separate package install. Project settings are stored in the plugin's SQLite database on the BB server.

```sh
git clone https://github.com/TeodorArg/bb-plugin-threadpalette.git
cd bb-plugin-threadpalette
bb plugin build .
bb plugin install .
```

Created by [TeodorArg](https://github.com/TeodorArg).
