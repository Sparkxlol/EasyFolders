import * as vscode from 'vscode';
import { Folder } from "./folderTree";

const FOLDER_LIST_KEY = 'savedFolders';

export async function saveFolders(context: vscode.ExtensionContext, folderList: Folder[]) {
    await context.globalState.update(FOLDER_LIST_KEY, folderList.map(f => ({
        label: f.label,
        folderDirectory: f.folderDirectory
    })));
}

export function getFolders(context: vscode.ExtensionContext): Folder[] {
    return context.globalState.get<FolderData[]>(FOLDER_LIST_KEY, []).map(f => new Folder(
        f.label,
        f.folderDirectory,
        vscode.TreeItemCollapsibleState.None
    ));
}

type FolderData = {
    label: string;
    folderDirectory: string;
}