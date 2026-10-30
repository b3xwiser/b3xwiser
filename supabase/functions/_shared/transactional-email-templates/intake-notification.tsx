import * as React from 'npm:react@18.3.1'
import {
  Body, Container, Head, Heading, Html, Preview, Text, Button, Hr, Section,
} from 'npm:@react-email/components@0.0.22'
import type { TemplateEntry } from './registry.ts'

const SITE_NAME = "B3xWiser"

interface IntakeNotificationProps {
  clientName?: string
  clientEmail?: string
  clientPhone?: string
  netWorth?: string
  stateOfResidence?: string
  referringAdvisorName?: string
  proposalUrl?: string
  intakeType?: string
  purposeSummary?: string
  timing?: string
}

const IntakeNotificationEmail = ({
  clientName,
  clientEmail,
  clientPhone,
  netWorth,
  stateOfResidence,
  referringAdvisorName,
  proposalUrl,
  intakeType,
  purposeSummary,
  timing,
}: IntakeNotificationProps) => (
  <Html lang="en" dir="ltr">
    <Head />
    <Preview>New intake submission from {clientName || 'a prospective client'}</Preview>
    <Body style={main}>
      <Container style={container}>
        <Heading style={h1}>New Client Intake Received</Heading>
        <Text style={text}>
          A new {intakeType || 'Wealth Structure'} intake has been submitted. The full answers are available through the protected summary link.
        </Text>
        <Section style={detailsBox}>
          <Text style={detailRow}><strong>Name:</strong> {clientName || 'Not provided'}</Text>
          <Text style={detailRow}><strong>Email:</strong> {clientEmail || 'Not provided'}</Text>
          <Text style={detailRow}><strong>Phone:</strong> {clientPhone || 'Not provided'}</Text>
          <Text style={detailRow}><strong>Net Worth:</strong> {netWorth || 'Not provided'}</Text>
          <Text style={detailRow}><strong>State:</strong> {stateOfResidence || 'Not provided'}</Text>
          {purposeSummary && <Text style={detailRow}><strong>Purpose:</strong> {purposeSummary}</Text>}
          {timing && <Text style={detailRow}><strong>Timing:</strong> {timing}</Text>}
          {referringAdvisorName && <Text style={detailRow}><strong>Referring Advisor:</strong> {referringAdvisorName}</Text>}
        </Section>
        {proposalUrl && (
          <Section style={buttonSection}>
            <Button style={button} href={proposalUrl}>
              View Proposal Summary
            </Button>
          </Section>
        )}
        <Hr style={hr} />
        <Text style={footer}>
          This is an automated notification from {SITE_NAME}. Log in to the advisor dashboard to review all submissions.
        </Text>
      </Container>
    </Body>
  </Html>
)

export const template = {
  component: IntakeNotificationEmail,
  subject: (data: Record<string, any>) =>
    `New Intake: ${data.clientName || 'Prospective Client'}`,
  displayName: 'Intake submission notification',
  previewData: {
    clientName: 'Jane Doe',
    clientEmail: 'jane@example.com',
    clientPhone: '(555) 123-4567',
    netWorth: '$5M – $15M',
    stateOfResidence: 'Florida',
    proposalUrl: 'https://b3xwiser.com/proposal',
  },
} satisfies TemplateEntry

const main = { backgroundColor: '#ffffff', fontFamily: "'Montserrat', Arial, sans-serif" }
const container = { padding: '32px 28px', maxWidth: '560px', margin: '0 auto' }
const h1 = { fontSize: '22px', fontWeight: '600' as const, color: '#1a1a1a', margin: '0 0 20px', fontFamily: "'Cormorant Garamond', Georgia, serif" }
const text = { fontSize: '14px', color: '#55575d', lineHeight: '1.6', margin: '0 0 16px' }
const detailsBox = { backgroundColor: '#f7f5f0', padding: '16px 20px', borderLeft: '3px solid hsl(155, 100%, 19%)' }
const detailRow = { fontSize: '14px', color: '#1a1a1a', lineHeight: '1.8', margin: '0' }
const buttonSection = { textAlign: 'center' as const, margin: '24px 0' }
const button = { backgroundColor: 'hsl(155, 100%, 19%)', color: '#ffffff', padding: '12px 28px', fontSize: '14px', fontWeight: '600' as const, textDecoration: 'none', display: 'inline-block' }
const hr = { borderColor: '#e5e5e5', margin: '24px 0' }
const footer = { fontSize: '12px', color: '#999999', margin: '0' }
