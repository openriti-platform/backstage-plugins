import { render, screen } from '@testing-library/react';
import { FeatureGate } from './FeatureGate';

// Mock the useOpenRitiFeatures hook to control feature flags in tests
const mockUseOpenRitiFeatures = jest.fn();
jest.mock('../../hooks/useOpenRitiFeatures', () => ({
  useOpenRitiFeatures: () => mockUseOpenRitiFeatures(),
}));

describe('FeatureGate', () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it('shows children when feature is enabled', () => {
    mockUseOpenRitiFeatures.mockReturnValue({
      workflows: { enabled: true },
    });

    render(
      <FeatureGate feature="workflows">
        <div>Workflows Content</div>
      </FeatureGate>,
    );

    expect(screen.getByText('Workflows Content')).toBeInTheDocument();
  });

  it('hides children when feature is disabled', () => {
    mockUseOpenRitiFeatures.mockReturnValue({
      workflows: { enabled: false },
    });

    render(
      <FeatureGate feature="workflows">
        <div>Workflows Content</div>
      </FeatureGate>,
    );

    expect(screen.queryByText('Workflows Content')).not.toBeInTheDocument();
  });

  it('shows children by default (features default to enabled)', () => {
    // Return empty object so feature lookup is undefined, triggering ?? true default
    mockUseOpenRitiFeatures.mockReturnValue({});

    render(
      <FeatureGate feature="workflows">
        <div>Workflows Content</div>
      </FeatureGate>,
    );

    expect(screen.getByText('Workflows Content')).toBeInTheDocument();
  });
});
