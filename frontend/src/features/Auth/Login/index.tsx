import { Button, Card, Divider, Form, Input, Typography } from 'antd'
import { useLogin } from '../../../hooks'
import { AuthLink } from '../../../components/AuthLink'
import logo from '../../../assets/logo.png'
import '../Auth.css'
import type { LoginFormValues } from '../schemas/auth.schema'

export function LoginComponent() {
  const login = useLogin()

  return (
    <div className="auth-page-container">
      <Card className="auth-card" 
        style={{ maxWidth: 420 }} 
        styles={{ body: { padding: '40px 32px' } }}
      >
        <div className="auth-logo-header">
          <img src={logo} alt="IF Logo" className="auth-logo-image" />
          <Typography.Title level={3} style={{ margin: 0, fontWeight: 700 }}>
            Bem-vindo de volta
          </Typography.Title>
          <Typography.Text type="secondary">
            Acesse a comunidade do Instituto Federal
          </Typography.Text>
        </div>

        <Form 
          name="login" 
          layout="vertical" 
          onFinish={(values: LoginFormValues) => login.mutate(values)} 
          requiredMark={false}
          autoComplete="off"
        >
          <Form.Item 
            name="email" 
            label={<span style={{ fontWeight: 500 }}>E-mail</span>} 
            rules={[{ required: true, type: 'email', message: 'Por favor, insira seu e-mail!' }]}
          >
            <Input size="large" placeholder="aluno@if.edu.br" />
          </Form.Item>
          
          <Form.Item 
            name="password" 
            label={<span style={{ fontWeight: 500 }}>Senha</span>} 
            rules={[{ required: true, message: 'Por favor, insira sua senha!' }]}
          >
            <Input.Password size="large" placeholder="••••••••" />
          </Form.Item>
          
          <Form.Item style={{ marginTop: 32, marginBottom: 24 }}>
            <Button 
              type="primary" 
              htmlType="submit" 
              size="large" 
              block 
              loading={login.isPending} 
              style={{ height: 48, fontSize: 16 }}
            >
              Entrar na plataforma
            </Button>
          </Form.Item>
        </Form>
        
        <Divider style={{ margin: '24px 0 16px' }} />

        <div className="auth-footer">
          <div style={{ marginBottom: 8 }}>
            Esqueceu sua senha? <AuthLink to="/forgot-password">Recuperar conta</AuthLink>
          </div>
          <div>
            Ainda não faz parte? <AuthLink to="/register">Crie sua conta</AuthLink>
          </div>
        </div>
      </Card>
    </div>
  )
}
