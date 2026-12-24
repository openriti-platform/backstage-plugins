import { render, screen } from '@testing-library/react';
import { ResourceTreeNode } from './ResourceTreeNode';
import type { LayoutNode } from './treeTypes';

function makeNode(overrides: Partial<LayoutNode> = {}): LayoutNode {
  return {
    id: 'node-1',
    kind: 'RenderedRelease',
    name: 'my-release',
    targetPlane: 'dataplane',
    parentIds: [],
    x: 0,
    y: 0,
    width: 200,
    height: 50,
    ...overrides,
  };
}

describe('ResourceTreeNode', () => {
  const defaultProps = {
    isSelected: false,
    onClick: jest.fn(),
  };

  it('shows the target plane subtitle for a RenderedRelease node', () => {
    render(<ResourceTreeNode {...defaultProps} node={makeNode()} />);

    expect(screen.getByText('Target plane: dataplane')).toBeInTheDocument();
  });

  it('omits the target plane subtitle when targetPlane is absent', () => {
    render(
      <ResourceTreeNode
        {...defaultProps}
        node={makeNode({ targetPlane: undefined })}
      />,
    );

    expect(screen.queryByText(/^Target plane:/)).not.toBeInTheDocument();
  });

  it('does not show the target plane subtitle for non-release kinds', () => {
    render(
      <ResourceTreeNode
        {...defaultProps}
        node={makeNode({ kind: 'Deployment' })}
      />,
    );

    expect(screen.queryByText(/^Target plane:/)).not.toBeInTheDocument();
  });

  it('shows the node name subtitle for a scheduled Pod node', () => {
    render(
      <ResourceTreeNode
        {...defaultProps}
        node={makeNode({
          kind: 'Pod',
          name: 'web-0',
          targetPlane: undefined,
          specObject: { spec: { nodeName: 'worker-1' } },
        })}
      />,
    );

    expect(screen.getByText('Node: worker-1')).toBeInTheDocument();
  });

  it('omits the node name subtitle when spec.nodeName is not set', () => {
    render(
      <ResourceTreeNode
        {...defaultProps}
        node={makeNode({
          kind: 'Pod',
          name: 'web-0',
          targetPlane: undefined,
          specObject: { spec: {} },
        })}
      />,
    );

    expect(screen.queryByText(/^Node:/)).not.toBeInTheDocument();
  });

  it('does not show the node name subtitle for non-Pod kinds', () => {
    render(
      <ResourceTreeNode
        {...defaultProps}
        node={makeNode({
          kind: 'Deployment',
          targetPlane: undefined,
          specObject: { spec: { nodeName: 'worker-1' } },
        })}
      />,
    );

    expect(screen.queryByText(/^Node:/)).not.toBeInTheDocument();
  });
});
