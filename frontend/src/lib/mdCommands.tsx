import React from 'react';
import { createRoot } from 'react-dom/client';
import { Modal, Input, ConfigProvider } from 'antd';
import { YoutubeOutlined } from '@ant-design/icons';
import type { ICommand, ExecuteState, TextAreaTextApi } from '@uiw/react-md-editor';

function showYoutubeModal(onConfirm: (url: string) => void) {
  const container = document.createElement('div');
  document.body.appendChild(container);
  const root = createRoot(container);

  function destroy() {
    root.unmount();
    document.body.removeChild(container);
  }

  function ModalContent() {
    const [url, setUrl] = React.useState('');
    const [open, setOpen] = React.useState(true);

    const handleOk = () => {
      if (url.trim()) {
        onConfirm(url.trim());
      }
      setOpen(false);
      setTimeout(destroy, 300);
    };

    const handleCancel = () => {
      setOpen(false);
      setTimeout(destroy, 300);
    };

    return (
      <ConfigProvider theme={{ token: { colorPrimary: '#32A041' } }}>
        <Modal
          open={open}
          title={
            <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
              <YoutubeOutlined style={{ color: '#ff0000', fontSize: 22 }} />
              <span style={{ fontWeight: 700 }}>Inserir vídeo do YouTube</span>
            </div>
          }
          onOk={handleOk}
          onCancel={handleCancel}
          okText="Inserir"
          cancelText="Cancelar"
          okButtonProps={{ style: { borderRadius: 20, background: '#32A041', borderColor: '#32A041' } }}
          cancelButtonProps={{ style: { borderRadius: 20 } }}
          centered
          width={480}
        >
          <p style={{ color: '#6b7280', marginBottom: 12 }}>
            Cole o link do YouTube abaixo. O vídeo será incorporado na postagem.
          </p>
          <Input
            size="large"
            autoFocus
            placeholder="https://www.youtube.com/watch?v=..."
            value={url}
            onChange={(e) => setUrl(e.target.value)}
            onPressEnter={handleOk}
            prefix={<YoutubeOutlined style={{ color: '#ff0000' }} />}
            style={{ borderRadius: 8 }}
          />
        </Modal>
      </ConfigProvider>
    );
  }

  root.render(<ModalContent />);
}

export const youtubeCommand: ICommand = {
  name: 'youtube',
  keyCommand: 'youtube',
  buttonProps: { 'aria-label': 'Inserir vídeo do YouTube', title: 'Inserir vídeo do YouTube' },
  icon: (
    <svg viewBox="0 0 24 24" width="14" height="14" fill="currentColor">
      <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"/>
    </svg>
  ),
  execute: (_state: ExecuteState, api: TextAreaTextApi) => {
    showYoutubeModal((url) => {
      api.replaceSelection(`\n${url}\n`);
    });
  },
};
