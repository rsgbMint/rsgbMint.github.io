-- Banco de pruebas: botón con rebotes al presionar y al soltar, más un "glitch" aislado
library ieee;
use ieee.std_logic_1164.all;

entity tb_antirrebote is
end entity;

architecture sim of tb_antirrebote is
  constant T_CLK : time := 100 us;     -- reloj de 10 kHz solo para que la simulación sea corta
  signal clk, rst, btn_in, btn_out, pulso : std_logic := '0';
  signal fin : boolean := false;

  -- aplica una secuencia de niveles, cada uno durante n ciclos
  procedure rebotar(signal s : out std_logic; niveles : std_logic_vector; ciclos : positive) is
  begin
    for i in niveles'range loop
      s <= niveles(i);
      wait for ciclos * T_CLK;
    end loop;
  end procedure;
begin
  clk <= not clk after T_CLK / 2 when not fin;

  dut : entity work.antirrebote
    generic map (CLK_HZ => 10_000, T_MS => 1)   -- N_ESPERA = 10 ciclos
    port map (clk, rst, btn_in, btn_out, pulso);

  estimulo : process
  begin
    rst <= '1'; wait for 3 * T_CLK; rst <= '0';
    wait for 5 * T_CLK;
    rebotar(btn_in, "1010110", 2);   -- presión con rebotes
    btn_in <= '1'; wait for 25 * T_CLK;
    rebotar(btn_in, "0101001", 2);   -- liberación con rebotes
    btn_in <= '0'; wait for 20 * T_CLK;
    btn_in <= '1'; wait for 3 * T_CLK; -- glitch corto: debe ignorarse
    btn_in <= '0'; wait for 20 * T_CLK;
    fin <= true;
    wait;
  end process;

  verifica : process
    variable n_pulsos : natural := 0;
  begin
    wait until rising_edge(clk);
    if pulso = '1' then n_pulsos := n_pulsos + 1; end if;
    if fin then
      assert n_pulsos = 1 report "Se esperaba exactamente 1 pulso, hubo " & integer'image(n_pulsos) severity error;
      report "OK: " & integer'image(n_pulsos) & " pulso(s) para 1 pulsación con rebotes + 1 glitch";
      wait;
    end if;
  end process;
end architecture;
