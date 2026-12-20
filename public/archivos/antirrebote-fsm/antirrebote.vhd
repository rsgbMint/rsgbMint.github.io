-- Antirrebote (debouncer) con máquina de estados finitos
-- Autor: R. S. Gutierrez Benito (@rsgb24)
--
-- Una transición de btn_in solo se acepta si la entrada se mantiene estable
-- durante T_MS milisegundos. Además entrega un pulso de un ciclo al presionar.
library ieee;
use ieee.std_logic_1164.all;

entity antirrebote is
  generic (
    CLK_HZ : positive := 27_000_000;  -- frecuencia del reloj de la placa
    T_MS   : positive := 10           -- tiempo de estabilidad exigido (ms)
  );
  port (
    clk     : in  std_logic;
    rst     : in  std_logic;          -- reset síncrono, activo en alto
    btn_in  : in  std_logic;          -- botón tal cual llega del pin (con rebotes)
    btn_out : out std_logic;          -- nivel limpio
    pulso   : out std_logic           -- '1' durante un ciclo al confirmar una pulsación
  );
end entity antirrebote;

architecture rtl of antirrebote is
  constant N_ESPERA : positive := CLK_HZ / 1000 * T_MS;  -- ciclos de reloj a esperar

  type estado_t is (REPOSO, CONFIRMA_1, PRESIONADO, CONFIRMA_0);
  signal estado : estado_t := REPOSO;

  signal sync     : std_logic_vector(1 downto 0) := "00";  -- sincronizador de 2 flip-flops
  signal contador : natural range 0 to N_ESPERA - 1 := 0;
begin

  -- 1) Sincronizador: evita metaestabilidad al llevar una señal asíncrona al dominio de clk
  process (clk)
  begin
    if rising_edge(clk) then
      sync <= sync(0) & btn_in;
    end if;
  end process;

  -- 2) Máquina de estados con contador de estabilidad
  process (clk)
  begin
    if rising_edge(clk) then
      pulso <= '0';
      if rst = '1' then
        estado   <= REPOSO;
        contador <= 0;
      else
        case estado is
          when REPOSO =>                      -- botón suelto y estable
            contador <= 0;
            if sync(1) = '1' then
              estado <= CONFIRMA_1;
            end if;

          when CONFIRMA_1 =>                  -- ¿la pulsación es real o un rebote?
            if sync(1) = '0' then
              estado <= REPOSO;               -- era un rebote: se descarta
            elsif contador = N_ESPERA - 1 then
              estado <= PRESIONADO;
              pulso  <= '1';                  -- pulsación confirmada
            else
              contador <= contador + 1;
            end if;

          when PRESIONADO =>                  -- botón presionado y estable
            contador <= 0;
            if sync(1) = '0' then
              estado <= CONFIRMA_0;
            end if;

          when CONFIRMA_0 =>                  -- ¿se soltó de verdad?
            if sync(1) = '1' then
              estado <= PRESIONADO;
            elsif contador = N_ESPERA - 1 then
              estado <= REPOSO;
            else
              contador <= contador + 1;
            end if;
        end case;
      end if;
    end if;
  end process;

  btn_out <= '1' when estado = PRESIONADO or estado = CONFIRMA_0 else '0';

end architecture rtl;
