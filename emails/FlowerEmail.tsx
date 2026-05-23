import {
  Html,
  Head,
  Preview,
  Body,
  Container,
  Section,
  Img,
  Heading,
  Text,
  Hr,
} from "@react-email/components";

type FlowerEmailProps = {
  senderName: string;
  subject: string;
  message: string;
};

export default function FlowerEmail({
  senderName,
  subject,
  message,
}: FlowerEmailProps) {
  return (
    <Html>
      <Head />
      <Body style={body}>
        <Container style={container}>
          <Section style={imageSection}>
            <Img src="cid:flower-image" alt="Flower" style={flowerImage} />
          </Section>
          <Section>
            <Preview>You received flowers from {senderName}!</Preview>
          </Section>

          <Section style={cardSection}>
            <Heading style={heading}>
              you received flowers from {senderName} 💐
            </Heading>

            <Text style={subheading}>{subject}</Text>

            <Hr style={hr} />

            <Section style={messageBox}>
              <Text style={messageText}>{message}</Text>
            </Section>

            <Hr style={hr} />

            <Text style={footer}>
              sent with <a href="https://crescentful.com">crescentful</a> 🌸
            </Text>
          </Section>
        </Container>
      </Body>
    </Html>
  );
}

const body = {
  backgroundColor: "#FFFBF0",
  fontFamily: "'Space Grotesk', 'Courier New', monospace",
  padding: "40px 20px",
  margin: 0,
};

const container = {
  maxWidth: "520px",
  margin: "0 auto",
  border: "4px solid #000",
  boxShadow: "6px 6px 0px #000",
};

const imageSection = {
  borderBottom: "4px solid #000",
};

const flowerImage = {
  width: "100%",
  height: "auto",
  display: "block",
};

const cardSection = {
  padding: "24px",
};

const heading = {
  fontSize: "22px",
  fontWeight: 700,
  color: "#000",
  margin: "0 0 8px",
  lineHeight: 1.3,
  textTransform: "uppercase" as const,
};

const subheading = {
  fontSize: "16px",
  color: "#555",
  margin: "0 0 16px",
  fontWeight: 500,
};

const hr = {
  border: "none",
  borderTop: "2px solid #000",
  margin: "20px 0",
};

const messageBox = {
  border: "4px solid #000",
  padding: "16px",
  backgroundColor: "#FFFBF0",
  boxShadow: "4px 4px 0px #000",
};

const messageText = {
  fontSize: "15px",
  color: "#000",
  lineHeight: 1.6,
  margin: 0,
  whiteSpace: "pre-wrap" as const,
};

const footer = {
  fontSize: "14px",
  color: "#000",
  textAlign: "center" as const,
  margin: 0,
  fontWeight: 700,
  textTransform: "uppercase" as const,
};
