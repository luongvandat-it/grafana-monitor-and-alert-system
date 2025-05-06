# Monitor System

A Docker-based monitoring system with Blackbox, Node Exporter, Prometheus, Loki, Promtail, Grafana, Alertmanager (email and webhook to Lark chat)

![System](./public/architecture.png)
---

## 🚀 Preparation

Ensure the following prerequisites are in place before deployment:

- ✅ Git
- ✅ Docker version **27.5.0+**
- ✅ Docker Compose version **v2.32.3+**
- ✅ Linux server (Recommended: **Ubuntu 20.04** or **22.04 LTS**)
- ✅ Nginx version **1.18.0+**
- ✅ HTTPS certificate
- ✅ Valid DNS record
- ✅ Email SMTP account (for alert notifications)

---

## 🛠️ Deployment Steps

### 1. Clone the Repository

```bash
git clone git@github.com:dayoneteams/odoocloud-monitor.git && cd monitor_system
```

### 2. Initialize

```bash
chmod +x init.sh && ./init.sh
```
![Init](./public/init_command.png)

### 3. Configure SMTP for Alerts

Edit Alertmanager email settings:

```bash
nano ./alertmanager/alertmanager.yml
# change smtp auth username and password, webhook url, email to
```
![Alertmanager](./public/alert_smtp.png)

Configure Grafana SMTP (optional):

```bash
nano ./grafana/grafana.ini

# [smtp]
# enabled = true
# host = email-smtp.ap-southeast-1.amazonaws.com:587
# user = user
# password = password
# from_address = odoo-noreply@odoocloud.sh
# from_name = Odoocloud Monitor System
# skip_verify = false
# use_tls = true

```

### 4. Configure Prometheus Tracking Domains

```bash
nano ./prometheus/prometheus.yml
```
![Domains](./public/domains.png)
### 5. Configure Alert Rules

```bash
nano ./prometheus/alert_rules.yml
# example domain down for more than 2 minutes
```
![Alert Rules](./public/alert_rule.png)
### 6. Start the Application

```bash
docker compose up -d
```

### 7. Configure Dashboard
Go to Dashboard and import dashboard ID: 1860, 13639, 13659

![Dashboard](./public/dashboard_import.png)
![Dashboard](./public/dashboard_import_2.png)

View more dashboard here: https://grafana.com/grafana/dashboards

---

## 🌐 Nginx Configuration

### 1. Create and Enable Nginx Config

```bash
cp nginx.conf /etc/nginx/sites-available/monitor
nano /etc/nginx/sites-available/monitor
```

### 2. Enable Site and Restart Nginx

```bash
ln -s /etc/nginx/sites-available/monitor /etc/nginx/sites-enabled/
nginx -t
systemctl restart nginx
```

---

## ✅ Verification

### 1. Check Container Status

```bash
docker ps
```
![Containers](./public/docker_ps.png)
### 2. Access Grafana

Visit your domain:
![Grafana](./public/granafa_ui.png)

## ▶️ Demo
### 1. Monitoring
- Domains
![Domains](./public/monitor_domains.png)

- Hardware
![Hardware](./public/monitor_hardware.png)

- Nginx and Docker logs
![Logs](./public/monitor_logs.png)

2. Alerting
- Webhook
![Webhook](./public/alert_lark.png)

- Email
![Email](./public/alert_mail.png)
## 🔧 Future Enhancements

- Check SMTP Config Duplication: Look into why both Alertmanager and Grafana need separate SMTP settings. Maybe it's just how modules work, or maybe it's duplicated.

- Add More Servers: Try adding more slave nodes to monitor (compose-slave.yml).

- Add Tracing: Set up Jaeger or Tempo for request tracing.

- Fix Grafana Contact Points: Check why adding contact points in Grafana doesn't work.