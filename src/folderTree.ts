import * as vscode from 'vscode';

export class FolderTree implements vscode.TreeDataProvider<Folder> {
    constructor(folders: Folder[]) {
        this.folders = folders;
    }

    private _onDidChangeTreeData: vscode.EventEmitter<Folder | undefined | null | void> = new vscode.EventEmitter();
    readonly onDidChangeTreeData = this._onDidChangeTreeData.event;

    public folders: Folder[] = [];

    getTreeItem(element: Folder): vscode.TreeItem {
        return element;
    }

    getChildren(): Thenable<Folder[]> {
        return Promise.resolve(this.folders);
    }

    addFolder(folder: Folder) {
        this.folders.push(folder);
        this._onDidChangeTreeData.fire();
    }
}

export class Folder extends vscode.TreeItem {
    constructor(
        public readonly folderName: string,
        public folderDirectory: string,
        public readonly collapsibleState: vscode.TreeItemCollapsibleState
    ) {
        super(folderName, collapsibleState);
        this.tooltip = `${this.folderName} - ${this.folderDirectory}`;

        this.command = {
            command: 'extension.openFolderInNewWindow',
            title: 'Open Folder in New Window',
            arguments: [this]
        };
    }
}