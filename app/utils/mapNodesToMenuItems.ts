import type { NavigationMenuItem } from '@nuxt/ui'

export function mapNodesToMenuItems(
    nodes: CourseNode[],
    extendItem: (node: CourseNode) => Record<string, any>
): NavigationMenuItem[] {
    return nodes.map(node => {
        // 1. Establish core structural invariants
        const menuItem: NavigationMenuItem = {
            label: node.title,
            description: node.description || undefined
        }

        // 2. Execute custom layout rule logic configuration injects
        const additionalProps = extendItem(node)

        // 3. Smoothly merge extra parameters (like 'to', 'icon', 'class', etc.)
        Object.assign(menuItem, additionalProps)

        // 4. Recursively execute mappings lower down the hierarchy tree branch
        if (node.children && node.children.length > 0) {
            menuItem.children = mapNodesToMenuItems(node.children, extendItem)
        }

        return menuItem
    })
}