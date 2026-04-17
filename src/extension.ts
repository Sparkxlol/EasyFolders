import * as vscode from 'vscode';
import { FolderTree, Folder } from "./folderTree";
import { saveFolders, getFolders } from './dataHandler';

export function activate(context: vscode.ExtensionContext) {
	const folderTree = new FolderTree(getFolders(context));

	vscode.window.registerTreeDataProvider('easy-folders-view', folderTree);

	const addFolderCommand = vscode.commands.registerCommand('extension.addFolder', async () => {
		const folderUri = await vscode.window.showOpenDialog({
			canSelectFolders: true,
			canSelectFiles: false,
			canSelectMany: false
		});

		if (!folderUri) {
			return;
		}

		const folderPath = folderUri[0].fsPath;
		const folderName = folderPath.split(/[\\/]/).pop() || folderPath;

		folderTree.addFolder(
			new Folder(
				folderName,
				folderPath,
				vscode.TreeItemCollapsibleState.None
			)
		);

		await saveFolders(context, folderTree.folders);
	});

	const openFolderInNewWindow = vscode.commands.registerCommand(
		'extension.openFolderInNewWindow',
		(folder: Folder) => {
			const uri = vscode.Uri.file(folder.folderDirectory);

			vscode.commands.executeCommand('vscode.openFolder', uri, true);
		}
	);

	context.subscriptions.push(addFolderCommand, openFolderInNewWindow);
}

export function deactivate() {}
