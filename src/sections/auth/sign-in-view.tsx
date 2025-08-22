import { useState, useCallback } from 'react';

import Box from '@mui/material/Box';
import Link from '@mui/material/Link';
import Button from '@mui/material/Button';
import Divider from '@mui/material/Divider';
import TextField from '@mui/material/TextField';
import IconButton from '@mui/material/IconButton';
import Typography from '@mui/material/Typography';
import InputAdornment from '@mui/material/InputAdornment';

import { useRouter } from 'src/routes/hooks';

import { Iconify } from 'src/components/iconify';

// ----------------------------------------------------------------------

export function SignInView() {
    const router = useRouter();

    const [showPassword, setShowPassword] = useState(false);

    const handleSignIn = useCallback(() => {
        router.push('/');
    }, [router]);

    const renderForm = (
        <Box
        sx={{
            display: 'flex',
            alignItems: 'flex-end',
            flexDirection: 'column',
        }}
        >
        <Box sx={{ display: 'flex', flexDirection: 'row', gap: 2, mb: 3 }}>
            
            <TextField
            fullWidth
            name="name"
            label="Full Name"
            defaultValue=""
            sx={{ mb: 3 }}
            slotProps={{
                inputLabel: { shrink: true },
            }}
            />

            <TextField
            fullWidth
            name="phone"
            label="Phone Number"
            defaultValue=""
            sx={{ mb: 3 }}
            slotProps={{
                inputLabel: { shrink: true },
            }}
            />
        </Box>      
          <Box sx={{ display: 'flex', flexDirection: 'row', gap: 2, mb: 3 }}>
  

          <TextField
          fullWidth
          name="email"
          label="Email Address"
          defaultValue=""
          sx={{ mb: 3 }}
          slotProps={{
            inputLabel: { shrink: true },
          }}
        />

<TextField
          fullWidth
          name="ID_proof"
          label="ID Proof"
          type="file"
          defaultValue=""
          sx={{ mb: 3 }}
          slotProps={{
            inputLabel: { shrink: true },
          }}
        />
          </Box>    


          <TextField
          fullWidth
          name="address"
          label="Address"
          defaultValue=""
          multiline
          rows={2}
          sx={{ mb: 3 }}
          slotProps={{
            inputLabel: { shrink: true },
          }}
        />
        <TextField
          fullWidth
          name="mt"
          label="MetaTrader Platform"
          select
          defaultValue="mt5"
          sx={{ mb: 3 }}
          slotProps={{
            inputLabel: { shrink: true },
          }}
        >
          <option value="mt4">MT4</option>
          <option value="mt5">MT5</option>
        </TextField>

        <TextField
          fullWidth
          name="mt_id"
          label="MetaTrader ID"
          defaultValue=""
          sx={{ mb: 3 }}
          slotProps={{
            inputLabel: { shrink: true },
          }}
        />

        <TextField
          fullWidth
          name="server"
          label="Server"
          defaultValue=""
          sx={{ mb: 3 }}
          slotProps={{
            inputLabel: { shrink: true },
          }}
        />

        <TextField
          fullWidth
          name="broker_name"
          label="Broker Name"
          defaultValue=""
          sx={{ mb: 3 }}
          slotProps={{
            inputLabel: { shrink: true },
          }}
        />

        <TextField
          fullWidth
          name="vps"
          label="VPS"
          defaultValue=""
          sx={{ mb: 3 }}
          slotProps={{
            inputLabel: { shrink: true },
          }}
        />

        <TextField
          fullWidth
          name="account_type"
          label="Account Type"
          select
          defaultValue="standard_usd"
          sx={{ mb: 3 }}
          slotProps={{
            inputLabel: { shrink: true },
          }}
        >
          <option value="standard_usd">Standard USD</option>
          <option value="cent_usd">Cent USD</option>
          <option value="zero_spread">Zero Spread Account</option>
          <option value="ecn">ECN Account</option>
          <option value="islamic">Islamic Account</option>
        </TextField>

        <TextField
          fullWidth
          name="leverage"
          label="Leverage"
          select
          defaultValue="1:100"
          sx={{ mb: 3 }}
          slotProps={{
            inputLabel: { shrink: true },
          }}
        >
          <option value="1:10">1:10</option>
          <option value="1:20">1:20</option>
          <option value="1:30">1:30</option>
          <option value="1:50">1:50</option>
          <option value="1:100">1:100</option>
          <option value="1:200">1:200</option>
          <option value="1:300">1:300</option>
          <option value="1:400">1:400</option>
          <option value="1:500">1:500</option>
          <option value="1:1000">1:1000</option>
          <option value="1:2000">1:2000</option>
          <option value="1:3000">1:3000</option>
          <option value="Unlimited">Unlimited</option>
        </TextField>

        <TextField
          fullWidth
          name="account_currency"
          label="Account Currency"
          select
          defaultValue="USD"
          sx={{ mb: 3 }}
          slotProps={{
            inputLabel: { shrink: true },
          }}
        >
          <option value="USD">USD</option>
          <option value="EUR">EUR</option>
          <option value="GBP">GBP</option>
          <option value="JPY">JPY</option>
        </TextField>

        <TextField
          fullWidth
          name="status"
          label="Account Status"
          select
          defaultValue="pending"
          sx={{ mb: 3 }}
          slotProps={{
            inputLabel: { shrink: true },
          }}
        >
          <option value="pending">Pending Verification</option>
          <option value="active">Active</option>
          <option value="suspended">Suspended</option>
          <option value="closed">Closed</option>
        </TextField> 

      <TextField
        fullWidth
        name="email"
        label="Email address"
        defaultValue=" "
        sx={{ mb: 3 }}
        slotProps={{
          inputLabel: { shrink: true },
        }}
      />

      <TextField
        fullWidth
        name="phone"
        label="Phone Number"
        defaultValue=""
        sx={{ mb: 3 }}
        slotProps={{
          inputLabel: { shrink: true },
        }}
      />

      <TextField
        fullWidth
        name="dateOfBirth"
        label="Date of Birth"
        type="date"
        defaultValue=""
        sx={{ mb: 3 }}
        slotProps={{
          inputLabel: { shrink: true },
        }}
      />

      <TextField
        fullWidth
        name="address"
        label="Address"
        defaultValue=""
        multiline
        rows={2}
        sx={{ mb: 3 }}
        slotProps={{
          inputLabel: { shrink: true },
        }}
      />

      <TextField
        fullWidth
        name="password"
        label="Password"
        defaultValue="@demo1234"
        type={showPassword ? 'text' : 'password'}
        slotProps={{
          inputLabel: { shrink: true },
          input: {
            endAdornment: (
              <InputAdornment position="end">
                <IconButton onClick={() => setShowPassword(!showPassword)} edge="end">
                  <Iconify icon={showPassword ? 'solar:eye-bold' : 'solar:eye-closed-bold'} />
                </IconButton>
              </InputAdornment>
            ),
          },
        }}
        sx={{ mb: 3 }}
      />

      <Button
        fullWidth
        size="large"
        type="submit"
        color="inherit"
        variant="contained"
        onClick={handleSignIn}
      >
        Sign in
      </Button>
    </Box>
  );

  return (
    <>
      <Box
        sx={{
          gap: 1.5,
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          mb: 5,
        }}
      >
        <Typography variant="h5">Sign in</Typography>
        <Typography
          variant="body2"
          sx={{
            color: 'text.secondary',
          }}
        >
          Don’t have an account?
          <Link variant="subtitle2" sx={{ ml: 0.5 }}>
            Get started
          </Link>
        </Typography>
      </Box>
      {renderForm}
      <Divider sx={{ my: 3, '&::before, &::after': { borderTopStyle: 'dashed' } }}>
        <Typography
          variant="overline"
          sx={{ color: 'text.secondary', fontWeight: 'fontWeightMedium' }}
        >
          OR
        </Typography>
      </Divider>
      <Box
        sx={{
          gap: 1,
          display: 'flex',
          justifyContent: 'center',
        }}
      >
        <IconButton color="inherit">
          <Iconify width={22} icon="socials:google" />
        </IconButton>
        <IconButton color="inherit">
          <Iconify width={22} icon="socials:github" />
        </IconButton>
        <IconButton color="inherit">
          <Iconify width={22} icon="socials:twitter" />
        </IconButton>
      </Box>
    </>
  );
}
