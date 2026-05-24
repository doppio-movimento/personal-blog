import Tree from './tree/Tree';

const Nav = (props) => {
    return (
        <div className="flex w-full">
            {props.trees.map((tree, n) => (
                <Tree
                    header={tree.header}
                    items={tree.items}
                    url={tree.url}
                    key={n}
                />
            ))}
        </div>
    );
};

export default Nav;
