#!/bin/bash

# Create directories
mkdir -p ./data/grafana ./data/prometheus ./data/loki

# Prometheus (UID 65534 = 'nobody' is used in many Prometheus containers)
sudo chown -R 65534:65534 ./data/prometheus

# Grafana (UID 472 is used by Grafana)
sudo chown -R 472:472 ./data/grafana

# Loki (usually uses root or nobody; try this first)
sudo chown -R 10001:10001 ./data/loki

# For node-exporter know host IP
IP=$(hostname -I | awk '{print $1}')
echo "host_ip{ip=\"$IP\"} 1" > ./node_exporter/textfile/host_ip.prom
