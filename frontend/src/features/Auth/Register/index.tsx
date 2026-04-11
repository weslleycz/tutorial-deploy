import { Button, Card, Divider, Form, Input, Typography } from "antd";
import { useRegister } from "../../../hooks";
import { AuthLink } from "../../../components/AuthLink";
import logo from "../../../assets/logo.png";
import type { RegisterFormValues } from "../schemas/auth.schema";
import '../Auth.css'

export function RegisterComponent() {
  const register = useRegister();

  return (
    <div className="auth-page-container">
      <Card className="auth-card" 
        style={{ maxWidth: 420 }}
        styles={{ body: { padding: "40px 32px" } }}
      >
        <div className="auth-logo-header">
          <img src={logo} alt="IF Logo" className="auth-logo-image" />
          <Typography.Title level={3} style={{ margin: 0, fontWeight: 700 }}>
            Criar conta
          </Typography.Title>
          <Typography.Text type="secondary">
            Junte-se à nossa comunidade acadêmica
          </Typography.Text>
        </div>

        <Form
          name="register"
          layout="vertical"
          onFinish={(values: RegisterFormValues) => register.mutate(values)}
          requiredMark={false}
          autoComplete="off"
        >
          <Form.Item
            name="name"
            label={<span style={{ fontWeight: 500 }}>Nome completo</span>}
            rules={[{ required: true, message: "Por favor, insira seu nome!" }]}
          >
            <Input size="large" placeholder="João Silva" />
          </Form.Item>

          <Form.Item
            name="email"
            label={<span style={{ fontWeight: 500 }}>E-mail</span>}
            rules={[{ required: true, message: "Por favor, insira um e-mail válido!" }]}
          >
            <Input size="large" placeholder="aluno@if.edu.br" />
          </Form.Item>

          <Form.Item
            name="password"
            label={<span style={{ fontWeight: 500 }}>Senha</span>}
            rules={[{ required: true, min: 6, message: "A senha deve ter pelo menos 6 caracteres" }]}
          >
            <Input.Password size="large" placeholder="••••••••" />
          </Form.Item>

          <Form.Item
            name="confirmPassword"
            label={<span style={{ fontWeight: 500 }}>Confirmar Senha</span>}
            dependencies={["password"]}
            rules={[
              { required: true, message: "As senhas não coincidem" },
              ({ getFieldValue }) => ({
                validator(_, value) {
                  if (!value || getFieldValue("password") === value) {
                    return Promise.resolve();
                  }
                  return Promise.reject(new Error("As senhas não coincidem!"));
                },
              }),
            ]}
          >
            <Input.Password size="large" placeholder="••••••••" />
          </Form.Item>

          <Form.Item style={{ marginTop: 32, marginBottom: 24 }}>
            <Button
              type="primary"
              htmlType="submit"
              size="large"
              block
              loading={register.isPending}
              style={{ height: 48, fontSize: 16 }}
            >
              Criar Cadastro
            </Button>
          </Form.Item>
        </Form>

        <Divider style={{ margin: "24px 0 16px" }} />

        <div className="auth-footer">
          <div style={{ marginBottom: 8 }}>
            Já tem uma conta? <AuthLink to="/login">Entrar agora</AuthLink>
          </div>
          <div>
            Teve problemas? <AuthLink to="/forgot-password">Recuperar conta</AuthLink>
          </div>
        </div>
      </Card>
    </div>
  );
}
