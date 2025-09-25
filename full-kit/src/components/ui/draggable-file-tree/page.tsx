'use client';

import {
    UncontrolledTreeEnvironment,
    Tree,
    StaticTreeDataProvider,
  } from "react-complex-tree";
  import { longTree } from "./data";
  import "react-complex-tree/lib/style-modern.css";
  console.log(JSON.stringify(longTree, null, 2));
  export default function App() {
    return (
      <UncontrolledTreeEnvironment
        dataProvider={
          new StaticTreeDataProvider(longTree.items, (item, data) => ({
            ...item,
            data,
          }))
        }
        getItemTitle={(item) => item.data}
        canDragAndDrop={true}
        canReorderItems={true}
        canDropOnFolder={true}
        canDropOnNonFolder={false}
        viewState={{
          "tree-1": {
            expandedItems: ["Fruit"],
          },
        }}
      >
        <Tree treeId="tree-1" rootItem="root" treeLabel="Tree Example" />
      </UncontrolledTreeEnvironment>
    );
  }
  