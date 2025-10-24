import {
  Html,
  Head,
  Font,
  Preview,
  Heading,
  Row,
  Section,
  Text,
} from '@react-email/components';

interface BookDemoEmailProps {
  name: string;
  email: string;
  childAge: string | number;
}

export default function BookDemoEmail({ name, email, childAge }: BookDemoEmailProps) {
  return (
    <Html lang="en" dir="ltr">
      <Head>
        <title>Demo Booking Confirmation</title>
        <Font
          fontFamily="Roboto"
          fallbackFontFamily="Verdana"
          webFont={{
            url: 'https://fonts.gstatic.com/s/roboto/v27/KFOmCnqEu92Fr1Mu4mxKKTU1Kg.woff2',
            format: 'woff2',
          }}
          fontWeight={400}
          fontStyle="normal"
        />
      </Head>
      <Preview>Thanks for booking your robotics demo, {name}!</Preview>
      <Section style={{ padding: '20px', fontFamily: 'Roboto, Verdana, sans-serif' }}>
        <Row>
          <Heading as="h2">Hello {name},</Heading>
        </Row>
        <Row>
          <Text>
            Thank you for booking a demo with our robotics school! We are excited to welcome you and your child to our interactive learning program.
          </Text>
        </Row>
        <Row>
          <Text>
            <strong>Child&apos;s Age:</strong> {childAge}
          </Text>
        </Row>
        <Row>
          <Text>
            <strong>Registered Email:</strong> {email}
          </Text>
        </Row>
        <Row>
          <Text>
            Our team will contact you shortly with the next steps to schedule your demo. We can&apos;t wait to help your child explore the exciting world of robotics!
          </Text>
        </Row>
        <Row>
          <Text>
            If you did not request this demo, please ignore this email.
          </Text>
        </Row>
      </Section>
    </Html>
  );
}
