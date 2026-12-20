# Flujo 100 % open source: GHDL + Yosys + nextpnr + Apicula + openFPGALoader
TOP    = antirrebote
DEVICE = GW1NZ-LV1QN48C6/I5
FAMILY = GW1NZ-1

all: $(TOP).fs

sim:
	ghdl -a --std=08 $(TOP).vhd tb_$(TOP).vhd
	ghdl -e --std=08 tb_$(TOP)
	ghdl -r --std=08 tb_$(TOP) --wave=tb.ghw

$(TOP).json: $(TOP).vhd
	yosys -m ghdl -p "ghdl --std=08 $< -e $(TOP); synth_gowin -top $(TOP) -json $@"

$(TOP)_pnr.json: $(TOP).json $(TOP).cst
	nextpnr-himbaechel --json $< --write $@ --device $(DEVICE) \
	  --vopt family=$(FAMILY) --vopt cst=$(TOP).cst --freq 27

$(TOP).fs: $(TOP)_pnr.json
	gowin_pack -d $(FAMILY) -o $@ $<

prog: $(TOP).fs
	openFPGALoader -b tangnano1k $<

clean:
	rm -f *.o *.cf *.json *.fs *.ghw tb_$(TOP)

.PHONY: all sim prog clean
