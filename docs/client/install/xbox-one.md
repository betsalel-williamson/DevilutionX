# Xbox One and Series

DevilutionX installs on Xbox One and Series consoles in Developer Mode, or in retail mode through a community installer.

## Developer Mode

1. Download and unzip [devilutionx-xbox-one-series.zip](https://github.com/diasurgical/devilutionX/releases/latest/download/devilutionx-xbox-one-series.zip).
2. In the Xbox Device Portal, choose **Add** under **Home** > **My games & apps**.
3. In **Deploy or Install Application**, choose `devilutionX.appx`, then **Next**.
4. In **Choose any necessary dependencies**, choose `Microsoft.VCLibs.appx`, then **Start**.
5. On your PC, open the shared `WindowsApps` folder and find the DevilutionX folder, which is named like `/LOCALFOLDER/*Gamr13*DevilutionX*/LocalState/diasurgical/devilution`.
6. Copy the [MPQ](../../glossary/mpq.md) files to it.
7. On the Xbox, press **View** on DevilutionX, select **Details**, and change its type from **App** to **Game**.

## Retail mode

1. Go to <https://gamr13.github.io/> and follow the instructions in its Discord server to install DevilutionX and an FTP server.
2. Open DevilutionX once, then open and start the FTP server.
3. Press **View** on DevilutionX and select **Manage game and add-ons**.
4. Go to **File info** and note the **FullName**.
5. With an FTP client on your PC, copy the MPQ files to `/LOCALFOLDER/<FullName>/LocalState/diasurgical/devilution`.

![The File info screen, showing the FullName](https://user-images.githubusercontent.com/204594/187104388-fc5648da-5629-4335-ae8b-403600721e2a.png)

The [Xbox One and Series guide](../platforms/xbox-one.md) shows the controls.
