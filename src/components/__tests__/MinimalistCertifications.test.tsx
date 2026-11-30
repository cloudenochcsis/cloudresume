import React from 'react';
import { render, screen } from '@testing-library/react';
import MinimalistCertifications from '../minimalist/MinimalistCertifications';

describe('MinimalistCertifications', () => {
  it('renders verified credentials with verification links', () => {
    render(<MinimalistCertifications />);

    expect(
      screen.getByRole('heading', { name: /Certifications & Credentials/i })
    ).toBeInTheDocument();
    expect(screen.getByText('Verified Credentials')).toBeInTheDocument();
    expect(screen.getByText('AWS Certified Solutions Architect – Associate')).toBeInTheDocument();
    expect(screen.getByText('HashiCorp Certified: Terraform Associate')).toBeInTheDocument();
    expect(screen.getByText('Microsoft Certified: Azure Administrator Associate')).toBeInTheDocument();

    const verifyLinks = screen.getAllByRole('link', { name: /\[verify credential\]/i });
    expect(verifyLinks).toHaveLength(4);
  });

  it('renders CKA and Terraform Infrastructure Engineer Professional (002) as in progress without verify links', () => {
    render(<MinimalistCertifications />);

    expect(screen.getByText('Certified Kubernetes Administrator (CKA)')).toBeInTheDocument();
    expect(screen.getByText('CKA')).toBeInTheDocument();
    expect(
      screen.getByText('HashiCorp Certified: Terraform Infrastructure Engineer Professional (002)')
    ).toBeInTheDocument();
    expect(screen.getByText('Terraform Pro (002)')).toBeInTheDocument();

    const inProgressBadges = screen.getAllByText('[in progress]');
    expect(inProgressBadges).toHaveLength(2);
  });
});
